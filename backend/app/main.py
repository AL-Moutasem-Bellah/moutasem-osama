from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from backend.app.database import create_db_and_tables
from backend.app import models
from backend.app.routers import admin, books, auth
from backend.app.import_books import import_books_and_admin
import os

app = FastAPI(title="Smart Library API")

# تمكين CORS للواجهة الأمامية
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()
    import_books_and_admin()

app.include_router(admin.router)
app.include_router(books.router)
app.include_router(auth.router)

# ترجمة ثابتة في الباكند (يمكن توسيعها من ملف أو قاعدة بيانات لاحقاً)
backend_translations = {
    "en": {
        "title": "Open Library Pro",
        "browse": "Browse",
        "assistant": "Assistant",
        "startReading": "Start Reading",
        "explore": "Explore Library",
        "aboutTitle": "About Library",
        "aboutText": "A project aiming to create a web page for every book ever published.",
        "follow": "Follow Us",
        "developers": "Developers",
        "heroQuote": "Discover your next favorite story and embark on unforgettable journeys.",
        "heroSub": "Explore thousands of books for free.",
        "readBtn": "Read Now",
        "rating": "Rating",
        "author": "Author",
        "categories": {
            "trending": "Trending Books",
            "science": "Science & Nature",
            "literature": "Literature & Fiction"
        },
        "devTitle": "Discover Reading",
        "devSubtitle": "Join millions of readers worldwide",
        "footer": {
            "about": "About Library",
            "text": "A project aiming to create a web page for every book ever published.",
            "follow": "Follow Us",
            "copyright": "© 2026 Open Library Pro | Developers: Osama, Basil, Moutasem"
        },
        "developers": {
            "osama": "Osama Taip",
            "basil": "Basil Mslmani",
            "moutasem": "Moutasem Miia"
        },
        "dropdownMenu": {
            "categories": "Categories",
            "authors": "Authors"
        }
    },
    "ar": {
        "title": "المكتبة الرقمية برو",
        "browse": "تصفح",
        "assistant": "المساعد",
        "startReading": "ابدأ القراءة",
        "explore": "استكشف المكتبة",
        "aboutTitle": "حول المكتبة",
        "aboutText": "مشروع يهدف لبناء صفحة ويب لكل كتاب تم نشره، نسعى لتوفير المعرفة للجميع.",
        "follow": "تابعنا",
        "developers": "المطورون",
        "heroQuote": "اكتشف قصتك القادمة واشرع في رحلات لا تُنسى.",
        "heroSub": "استكشف آلاف الكتب مجاناً.",
        "readBtn": "إقرأ الآن",
        "rating": "التقييم",
        "author": "المؤلف",
        "categories": {
            "trending": "الكتب الشائعة",
            "science": "العلوم والطبيعة",
            "literature": "الأدب والروايات"
        },
        "devTitle": "اكتشف القراءة",
        "devSubtitle": "انضم لملايين القراء حول العالم",
        "footer": {
            "about": "حول المكتبة",
            "text": "مشروع يهدف لبناء صفحة ويب لكل كتاب تم نشره، نسعى لتوفير المعرفة للجميع.",
            "follow": "تابعنا",
            "copyright": "© 2026 المكتبة الرقمية برو | المطورون: أسامة، باسل، معتصم"
        },
        "developers": {
            "osama": "أسامة تميم طيب",
            "basil": "باسل مسلماني",
            "moutasem": "معتصم باللَّـه ميِّا"
        },
        "dropdownMenu": {
            "categories": "الفئات",
            "authors": "المؤلفون"
        }
    }
}

@app.get("/translations")
def get_translations():
    return backend_translations

@app.get("/dataset/my_data.csv")
def get_dataset_csv():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "..", "..", "dataset", "my_data.csv")
    csv_path = os.path.abspath(csv_path)

    if not os.path.isfile(csv_path):
        return {"detail": "CSV file not found"}

    return FileResponse(csv_path, media_type="text/csv", filename="my_data.csv")

@app.get("/")
def home():
    return {"message": "Welcome to the Smart Library System!"}