from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlmodel import Session, select
from backend.app.database import engine
from backend.app.models import User
from typing import Optional
router = APIRouter(prefix="/auth", tags=["Auth"])

# هذا هو "مفتاح" الدخول الذي سنعطيه للأدمن (بشكل مبسط حالياً)
ADMIN_TOKEN = "super-secret-admin-access-key"

# دالة للحصول على الجلسة (بنفس أسلوبك)  
def get_db():
    with Session(engine) as session:
        yield session

# 1️⃣ مسار تسجيل الدخول (Login)
@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # البحث عن المستخدم في الداتابيز
    statement = select(User).where(User.username == form_data.username)
    user = db.exec(statement).first()

    # التحقق من وجود المستخدم وصحة كلمة المرور
    if not user or user.password != form_data.password :
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="اسم المستخدم أو كلمة المرور غير صحيحة"
        )

    # إذا كان أدمن نعطيه التوكن الخاص بالمدراء، وإذا كان يوزر نعطيه توكن مختلف
    token = ADMIN_TOKEN if user.is_admin else f"user-token-{user.id}"
    return {"access_token": token, "token_type": "bearer"}

#  2️⃣ مسار إنشاء حساب جديد (Signup)
@router.post("/signup")
def signup(username: str, password: str, db: Session = Depends(get_db)):
    # 1. التأكد إذا كان اسم المستخدم موجوداً من قبل (عشان ما يتكرر)
    existing_user = db.exec(select(User).where(User.username == username)).first()
    if existing_user:
        raise HTTPException(
            status_code=400, 
            detail="اسم المستخدم هذا موجود مسبقاً، اختر اسماً آخر"
        )
    
    # 2. إنشاء كائن المستخدم الجديد
    # ملاحظة: is_admin دائماً False للمستخدمين الجدد لضمان الأمان
    new_user = User(username=username, password=password, is_admin=False)
    
    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user) # تحديث الكائن ليأخذ الـ ID التلقائي من القاعدة
        return {"message": "تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول."}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="حدث خطأ أثناء إنشاء الحساب")

# 3️⃣ "الحارس" (Dependency) الذي سنضعه في ملف admin.py
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login", auto_error=False)

def require_admin(token: str = Depends(oauth2_scheme)):
    if token != ADMIN_TOKEN:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="غير مسموح لك بالقيام بهذه العملية"
        )
    return "admin"

# 4️⃣ جالب بيانات المستخدم (اختياري لمحرك البحث)
def get_current_user_optional(token: Optional[str] = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    # إذا لم يرسل أسامة توكن (زائر عادي)، نرجعه بسلام
    if not token:
        return None
    
    # إذا كان أدمن
    if token == ADMIN_TOKEN:
        return {"id": 1, "username": "admin", "is_admin": True}
    
    # إذا كان يوزر عادي
    if token.startswith("user-token-"):
        try:
            user_id = int(token.split("-")[-1])
            user = db.get(User, user_id)
            if user:
                return {"id": user.id, "username": user.username, "is_admin": False}
        except Exception:
            return None # في حال كان التوكن تالفاً أو ملعوباً به
            
    return None