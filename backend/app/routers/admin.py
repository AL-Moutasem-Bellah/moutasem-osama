from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List

from sqlmodel import Session, select

from backend.app.database import engine
from backend.app.models import Book

# استيراد "الحارس" من ملف auth
from backend.app.routers.auth import require_admin 

# ---------- Dependency: Session ----------
def get_db():
    db = Session(engine)
    try:
        yield db
    finally:
        db.close()


router = APIRouter(prefix="/admin", tags=["Admin"])


# ---------- Schemas (Request Bodies) ----------
class BookCreate(BaseModel):
    title: str
    author: str
    description: Optional[str] = None
    genres: Optional[str] = None
    avg_rating: Optional[float] = None
    num_ratings: Optional[int] = None
    url: Optional[str] = None
    img_url: Optional[str] = None


class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    description: Optional[str] = None
    genres: Optional[str] = None
    avg_rating: Optional[float] = None
    num_ratings: Optional[int] = None
    url: Optional[str] = None
    img_url: Optional[str] = None


# ---------- Admin CRUD ----------

# إضافة كتاب (محمي)
@router.post("/books", response_model=Book)
def admin_create_book(
    payload: BookCreate, 
    db: Session = Depends(get_db), 
    admin: str = Depends(require_admin) # الحماية
):
    book = Book(**payload.dict())
    db.add(book)
    db.commit()
    db.refresh(book)
    return book


# تعديل كتاب (محمي)
@router.put("/books/{book_id}", response_model=Book)
def admin_update_book(
    book_id: int, 
    payload: BookUpdate, 
    db: Session = Depends(get_db), 
    admin: str = Depends(require_admin) # الحماية
):
    book = db.get(Book, book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")

    data = payload.dict(exclude_unset=True)

    for key, value in data.items():
        setattr(book, key, value)

    db.add(book)
    db.commit()
    db.refresh(book)
    return book


# حذف كتاب (محمي)
@router.delete("/books/{book_id}")
def admin_delete_book(
    book_id: int, 
    db: Session = Depends(get_db), 
    admin: str = Depends(require_admin) # الحماية
):
    book = db.get(Book, book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")

    db.delete(book)
    db.commit()
    return {"message": "Book deleted successfully"}


# عرض كل الكتب للأدمن (محمي)
@router.get("/books")
def admin_list_books(
    limit: int = 50, 
    offset: int = 0, 
    db: Session = Depends(get_db), 
    admin: str = Depends(require_admin) # الحماية
):
    statement = select(Book).offset(offset).limit(limit)
    return db.exec(statement).all()