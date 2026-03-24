import csv
import os
from sqlmodel import Session, select, SQLModel, text
from database import engine
from models import Book, User

def import_books_and_admin():
    # 1️⃣ إنشاء الجداول إذا لم تكن موجودة
    print("🛠️ جاري التأكد من وجود الجداول...")
    SQLModel.metadata.create_all(engine)

    # 2️⃣ تحديد مسار ملف الـ CSV
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "..", "..", "dataset", "my_data.csv")
    
    with Session(engine) as session:
        try:
           # 3️⃣ تنظيف قاعدة البيانات (لحل مشكلة التبعية والعلاقات)
          print("🧹 جاري تنظيف الجداول القديمة (Books, Users, History, Favorites)...")
          with Session(engine) as session:
            # هذا السطر السحري يحذف كل شيء بالترتيب الصحيح ويرجع الـ IDs تبدأ من 1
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
                    try:
                        b_id = int(row["Id"].replace(',', '')) if row.get("Id") else None
                        b_avg = float(row["Avg_Rating"].replace(',', '')) if row.get("Avg_Rating") else 0.0
                        b_num = int(row["Num_Ratings"].replace(',', '')) if row.get("Num_Ratings") else 0
                        
                        book = Book(
                            id=b_id,
                            title=row.get("Book"),
                            author=row.get("Author"),
                            description=row.get("Description"),
                            genres=row.get("Genres"),
                            avg_rating=b_avg,
                            num_ratings=b_num,
                            url=row.get("URL"),
                            img_url=row.get("Img_URL")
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