from fastapi import APIRouter, HTTPException, Depends ,Query
from sqlmodel import Session, select, col, or_, func, case, text
from backend.app.database import get_session
from backend.app.models import Book, SearchHistory, Favorite
from typing import List, Optional
from backend.app.routers.auth import get_current_user_optional  # دالة جلب المستخدم (سأشرحها بالأسفل)
router = APIRouter(prefix="/books", tags=["Books"])

# ✅ تعديل: استخدام Depends(get_session) لضمان الحصول على جلسة صحيحة وتلقائية الإغلاق
@router.get("/", response_model=List[Book])
def list_books(limit: int = 20, offset: int = 0, session: Session = Depends(get_session)):
    statement = select(Book).offset(offset).limit(limit)
    return session.exec(statement).all()

@router.get("/{book_id}", response_model=Book)
def get_book(book_id: int, session: Session = Depends(get_session)):
    # الآن session هي كائن حقيقي ولديه دالة get
    book = session.get(Book, book_id)
    if not book: 
        raise HTTPException(status_code=404, detail="Book not found")
    return book

@router.get("/search/", response_model=List[Book])
def search_books(
    q: str, 
    session: Session = Depends(get_session),
    current_user: Optional[dict] = Depends(get_current_user_optional)
):
    # --- 1. تنظيف وفصل كلمات البحث ---
    words = [w.strip() for w in q.split() if w.strip()]
    if not words:
        return []

    # --- 2. بناء نظام النقاط والشروط ---
    score_elements = []
    or_conditions = []

    for w in words:
        pattern = f"%{w}%"
        match_condition = or_(
            col(Book.title).ilike(pattern),
            col(Book.author).ilike(pattern),
            col(Book.description).ilike(pattern)
        )
        or_conditions.append(match_condition)
        
        score_elements.append(
            case((col(Book.title).ilike(pattern), 15), else_=0) +
            case((col(Book.author).ilike(pattern), 10), else_=0) +
            case((col(Book.description).ilike(pattern), 5), else_=0)
        )

    total_score = (sum(score_elements)).label("relevancy_score")

    # --- 3. بناء الاستعلام والترتيب ---
    statement = (
        select(Book, total_score)
        .where(or_(*or_conditions))
        .order_by(
            text("relevancy_score DESC"),
            Book.num_ratings.desc(),
            Book.avg_rating.desc()
        )
        .limit(30)
    )

    results = session.exec(statement).all()
    # استخدام model_validate لضمان عدم ضياع البيانات بعد الـ commit
    books_only = [Book.model_validate(row[0]) for row in results]

    # --- 4. [تحديث] حفظ عملية البحث في السجل (بدون تكرار + تحديث الوقت) ---
    if current_user:
        try:
            from datetime import datetime
            
            # التأكد إذا كان المستخدم بحث عن نفس الكلمة سابقاً
            existing_entry = session.exec(
                select(SearchHistory).where(
                    SearchHistory.user_id == current_user["id"],
                    SearchHistory.query == q
                )
            ).first()

            if existing_entry:
                # إذا كانت موجودة: نحدّث الوقت فقط لتظهر في مقدمة السجل
                existing_entry.timestamp = datetime.utcnow()
                session.add(existing_entry)
            else:
                # إذا لم تكن موجودة: نقوم بإضافتها كسطر جديد
                new_history = SearchHistory(
                    query=q, 
                    user_id=current_user["id"],
                    timestamp=datetime.utcnow()
                )
                session.add(new_history)
            
            session.commit()
            
        except Exception as e:
            session.rollback()
            print(f"⚠️ خطأ غير متوقع عند حفظ السجل: {e}")

    return books_only

@router.post("/favorite/{book_id}")
def toggle_favorite(
    book_id: int, 
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user_optional) # نحتاج يوزر مسجل حصراً
):
    if not current_user:
        raise HTTPException(status_code=401, detail="يجب تسجيل الدخول لإضافة الكتب للمفضلة")

    # التأكد إذا كان الكتاب موجوداً أصلاً في المفضلة
    statement = select(Favorite).where(Favorite.user_id == current_user["id"], Favorite.book_id == book_id)
    existing_fav = session.exec(statement).first()

    if existing_fav:
        # إذا كان موجوداً، نقوم بحذفه (Toggle)
        session.delete(existing_fav)
        session.commit()
        return {"message": "تمت الإزالة من المفضلة"}
    
    # إذا لم يكن موجوداً، نضيفه
    new_fav = Favorite(user_id=current_user["id"], book_id=book_id)
    session.add(new_fav)
    session.commit()
    return {"message": "تمت الإضافة للمفضلة"}

@router.get("/my-favorites/", response_model=List[Book])
def get_my_favorites(
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user_optional)
):
    if not current_user:
        raise HTTPException(status_code=401, detail="سجل دخولك أولاً")
    
    # جلب كل الكتب التي وضعها هذا المستخدم في مفضلته
    statement = select(Book).join(Favorite).where(Favorite.user_id == current_user["id"])
    return session.exec(statement).all()

@router.get("/my-history/")
def get_my_history(
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user_optional)
):
    if not current_user:
        raise HTTPException(status_code=401, detail="سجل دخولك أولاً")
    
    # جلب آخر 10 كلمات بحث لهذا المستخدم
    statement = select(SearchHistory).where(SearchHistory.user_id == current_user["id"]).order_by(SearchHistory.timestamp.desc()).limit(10)
    return session.exec(statement).all()