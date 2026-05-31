from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from groq import Groq
import os
import json
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

df = pd.read_excel("Car details v3.xlsx")
df = df.dropna(subset=["selling_price", "fuel", "seats"])
df["selling_price"] = pd.to_numeric(df["selling_price"], errors="coerce")
df["seats"] = pd.to_numeric(df["seats"], errors="coerce")

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class Preferences(BaseModel):
    budget: int
    fuel: str
    use_case: str
    seats: int

@app.get("/")
def health():
    return {"status": "ok"}

@app.post("/recommend")
def recommend(prefs: Preferences):
    filtered = df[
        (df["selling_price"] <= prefs.budget) &
        (df["fuel"].str.lower() == prefs.fuel.lower())
    ]

    if prefs.seats >= 7:
        filtered = filtered[filtered["seats"] >= 7]
    elif prefs.seats <= 5:
        filtered = filtered[filtered["seats"] <= 5]

    filtered = filtered.nlargest(20, "selling_price")

    car_list = ""
    for _, row in filtered.iterrows():
        car_list += f"- {row['name']} ({int(row['year'])}) | ₹{int(row['selling_price']):,} | {row['fuel']} | {row['transmission']} | {row['mileage']} | {int(row['seats'])} seats | {row['km_driven']} km driven | {row['owner']}\n"

    if not car_list:
        return {"recommendations": [], "explanation": "No cars found matching your criteria."}

    prompt = f"""You are a helpful car buying assistant for the Indian market.

A buyer is looking for a car with these preferences:
- Budget: ₹{prefs.budget:,}
- Fuel type: {prefs.fuel}
- Use case: {prefs.use_case}
- Seats needed: {prefs.seats}

Here are available cars from our database:
{car_list}

Pick the TOP 3 best matches for this buyer. For each car, explain in 2-3 sentences why it suits them specifically based on their use case and preferences.

Respond in this exact JSON format:
{{
  "recommendations": [
    {{
      "name": "car name",
      "year": year,
      "price": price_number,
      "fuel": "fuel type",
      "transmission": "transmission type",
      "mileage": "mileage value",
      "seats": seats_number,
      "why": "explanation of why this suits the buyer"
    }}
  ]
}}

Only return the JSON, nothing else."""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1000,
    )

    text = response.choices[0].message.content.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    result = json.loads(text.strip())
    return result