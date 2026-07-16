from fastapi import FastAPI
from app.route.chat import router
app = FastAPI()

app.include_router(router)
@app.get("/")
def home():
    return {"message":"Mohit is playing"}
    
@app.get("/square/{num}")
def square(num: int):
    return {"square": num * num}

