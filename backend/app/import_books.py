import csv
import os
from sqlmodel import Session, select, SQLModel, text
from backend.app.database import engine
from backend.app.models import Book, User

def import_books_and_admin():
    # 1️⃣ إنشاء الجداول إذا لم تكن موجودة
    print("🛠️ جاري التأكد من وجود الجداول...")
    SQLModel.metadata.create_all(engine)

    # 2️⃣ تحديد مسار ملف الـ CSV
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "..", "..", "dataset", "my_data.csv")
    
    with Session(engine) as session:
        try:
            existing_books = session.exec(select(Book).limit(1)).first()
            if existing_books:
                print("✅ بيانات الكتب موجودة بالفعل، سيتم تحديث الإدخالات الحالية من CSV (خاصة img_url).")

                # إذا كان هناك كتب موجودة، نجري تحديثاً جزئياً (خصوصاً img_url) بدل الإعادة الكاملة
                with Session(engine) as update_session:
                    if not os.path.exists(csv_path):
                        print(f"❌ لم يتم العثور على ملف CSV عند {csv_path} لتحديث البيانات")
                        return

                    with open(csv_path, mode="r", encoding="utf-8") as file:
                        reader = csv.DictReader(file)
                        for row in reader:
                            raw_id = row.get("Id") or row.get("Unnamed: 0") or row.get("id") or row.get("index")
                            if not raw_id:
                                continue

                            try:
                                book_id = int(str(raw_id).replace(',', '').strip())
                            except Exception:
                                continue

                            book_obj = update_session.get(Book, book_id)
                            if not book_obj:
                                continue

                            updated = False
                            img_val = row.get("Img_Url") or row.get("Img_URL")
                            if img_val and (not book_obj.img_url or book_obj.img_url.strip() == ""):
                                book_obj.img_url = img_val.strip()
                                updated = True

                            if row.get("URL") and (not book_obj.url or book_obj.url.strip() == ""):
                                book_obj.url = row.get("URL").strip()
                                updated = True

                            if updated:
                                update_session.add(book_obj)

                    update_session.commit()

                print("✅ تم تحديث بيانات الكتب من CSV.")
                return

            # 3️⃣ تنظيف قاعدة البيانات (لحل مشكلة التبعية والعلاقات)
            print("🧹 جاري تنظيف الجداول القديمة (Books, Users, History, Favorites)...")
            with Session(engine) as session:
                if engine.url.drivername.startswith("sqlite"):
                    session.execute(text("DELETE FROM searchhistory"))
                    session.execute(text("DELETE FROM favorite"))
                    session.execute(text("DELETE FROM books"))
                    session.execute(text("DELETE FROM \"user\""))
                    session.commit()
                else:
                    session.execute(text("TRUNCATE TABLE searchhistory, favorite, books, \"user\" RESTART IDENTITY CASCADE"))
                    session.commit()

            # 4️⃣ إنشاء حساب الأدمن
            print("👤 إنشاء حساب الأدمن الافتراضي...")
            admin = User(username="admin", password="password123", is_admin=True)
            session.add(admin)
            session.commit()
            print("✅ تم إنشاء حساب الأدمن (admin / password123)")

            # 5️⃣ استيراد الكتب من CSV
            if not os.path.exists(csv_path):
                print(f"❌ خطأ: لم يتم العثور على الملف في {csv_path}")
                return

            print(f"🚀 بدء استيراد الكتب من {csv_path}...")
            books_to_add = []
            with open(csv_path, mode="r", encoding="utf-8") as file:
                reader = csv.DictReader(file)
                for row in reader:
                    # تنظيف الأرقام من الفواصل وتحويلها
                    raw_id = row.get("Id") or row.get("Unnamed: 0") or row.get("id") or row.get("index")
                    try:
                        b_id = int(str(raw_id).replace(',', '')) if raw_id else None
                    except Exception:
                        b_id = None

                    try:
                        b_avg = float(row["Avg_Rating"].replace(',', '')) if row.get("Avg_Rating") else 0.0
                    except Exception:
                        b_avg = 0.0

                    try:
                        b_num = int(row["Num_Ratings"].replace(',', '')) if row.get("Num_Ratings") else 0
                    except Exception:
                        b_num = 0
                        
                        book = Book(
                            id=b_id,
                            title=row.get("Book"),
                            author=row.get("Author"),
                            description=row.get("Description"),
                            genres=row.get("Genres"),
                            avg_rating=b_avg,
                            num_ratings=b_num,
                            url=row.get("URL"),
                            img_url=row.get("Img_Url") or row.get("Img_URL")
                        )
                        books_to_add.append(book)
                    except Exception as row_err:
                        print(f"⚠️ تخطي سطر بسبب خطأ في البيانات: {row_err}")
                        continue

            if books_to_add:
                session.add_all(books_to_add)
                session.commit()
                print(f"✨ نجاح! تم استيراد {len(books_to_add)} كتاب إلى قاعدة البيانات.")
            else:
                print("⚠️ لم يتم العثور على بيانات كتب صالحة لاستيرادها.")

        except Exception as e:
            session.rollback()
            print(f"❌ حدث خطأ أثناء العملية: {e}")

if __name__ == "__main__":
    import_books_and_admin()