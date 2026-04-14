from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import psycopg2

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection function
def get_connection():
    return psycopg2.connect(
        dbname="urbanmove",
        user="tanishqnandwana",  # your Mac username
        password="",
        host="localhost",
        port="5432"
    )

# Get all houses
@app.get("/houses")
def get_houses():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM houses;")
    rows = cursor.fetchall()

    houses = []
    for row in rows:
        houses.append({
            "id": row[0],
            "latitude": row[1],
            "longitude": row[2],
            "price": row[3],
            "location": row[4],
            "city": row[5]
        })

    cursor.close()
    conn.close()

    return houses

# Recommendation logic (ML-like)
def recommend_house(budget):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM houses;")
    rows = cursor.fetchall()

    best_match = None
    best_diff = float("inf")

    for row in rows:
        price_str = row[3]
        price = int(price_str.replace("₹", "").replace("K", "")) * 1000

        diff = budget - price

        if diff >= 0 and diff < best_diff:
            best_diff = diff
            best_match = row

    cursor.close()
    conn.close()

    if best_match:
        return {
            "id": best_match[0],
            "latitude": best_match[1],
            "longitude": best_match[2],
            "price": best_match[3],
            "location": best_match[4],
            "city": best_match[5]
        }

    return {"message": "No suitable house found"}

# Recommendation API
@app.get("/recommend")
def get_recommendation(budget: int):
    return recommend_house(budget)