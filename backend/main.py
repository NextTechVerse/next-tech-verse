from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from models import User, Article, UserCreate
from auth import create_access_token, get_current_user
from config import settings
import bcrypt

app = FastAPI()

# CORS middleware
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://your-domain.com",  # Add your production domain
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# MongoDB connection
client = MongoClient(settings.MONGODB_URL)
db = client[settings.MONGODB_DB_NAME]

@app.post("/auth/register")
async def register(user: UserCreate):
    if db.users.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = bcrypt.hashpw(user.password.encode(), bcrypt.gensalt())
    user_data = {
        "email": user.email,
        "name": user.name,
        "password": hashed_password,
        "avatar": f"https://i.pravatar.cc/150?u={user.email}"
    }
    
    result = db.users.insert_one(user_data)
    user_data["_id"] = str(result.inserted_id)
    del user_data["password"]
    
    token = create_access_token(data={"sub": user.email})
    return {"user": user_data, "token": token}

@app.post("/auth/login")
async def login(email: str, password: str):
    user = db.users.find_one({"email": email})
    if not user or not bcrypt.checkpw(password.encode(), user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token(data={"sub": email})
    user_data = {
        "_id": str(user["_id"]),
        "email": user["email"],
        "name": user["name"],
        "avatar": user["avatar"]
    }
    return {"user": user_data, "token": token}

@app.get("/articles")
async def get_articles():
    articles = list(db.articles.find())
    for article in articles:
        article["_id"] = str(article["_id"])
    return articles

@app.get("/articles/{category}")
async def get_articles_by_category(category: str):
    articles = list(db.articles.find({"category": category}))
    for article in articles:
        article["_id"] = str(article["_id"])
    return articles

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)