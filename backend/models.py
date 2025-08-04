from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class UserCreate(BaseModel):
    email: str
    name: str
    password: str

class User(BaseModel):
    id: str
    email: str
    name: str
    avatar: Optional[str] = None

class Article(BaseModel):
    id: str
    title: str
    content: str
    summary: str
    category: str
    image: str
    published_at: datetime
    author: str
    tags: List[str]