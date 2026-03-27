from typing import Optional, List
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime

# 1. جدول سجل البحث
class SearchHistory(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    query: str 
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    user_id: int = Field(foreign_key="user.id")
    
    # إضافة هذا السطر لتكتمل العلاقة مع User
    user: "User" = Relationship(back_populates="search_history")

# 2. جدول المفضلة
class Favorite(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    # تعديل اسم الجدول هنا ليتطابق مع books
    book_id: int = Field(foreign_key="books.id") 
    added_at: datetime = Field(default_factory=datetime.utcnow)

    user: "User" = Relationship(back_populates="favorites")
    book: "Book" = Relationship(back_populates="favorited_by")

# 3. جدول الكتب
class Book(SQLModel, table=True):
    __tablename__= "books"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    author: str
    description: Optional[str] = None
    genres: Optional[str] = None
    avg_rating: Optional[float] = None
    num_ratings: Optional[int] = None
    url: Optional[str] = None
    img_url: Optional[str] = None

    favorited_by: List[Favorite] = Relationship(back_populates="book")

# 4. جدول المستخدمين
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    password: str 
    is_admin: bool = Field(default=False)
    
    search_history: List[SearchHistory] = Relationship(back_populates="user")
    favorites: List[Favorite] = Relationship(back_populates="user")