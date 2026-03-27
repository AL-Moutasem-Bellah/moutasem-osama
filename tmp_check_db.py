from sqlmodel import Session, select
from backend.app.database import engine
from backend.app.models import Book
with Session(engine) as s:
    total = s.exec(select(Book)).all()
    print('count', len(total))
    for b in total[:5]:
        print(b.id, b.title, b.img_url)
