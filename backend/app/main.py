from fastapi import FastAPI
from database import create_db_and_tables
import models
from routers import admin, books, auth 

app = FastAPI(title="Smart Library API")

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

app.include_router(admin.router)
app.include_router(books.router)
app.include_router(auth.router)

@app.get("/")
def home():
    return {"message": "Welcome to the Smart Library System!"}