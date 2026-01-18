from fastapi import FastAPI

app = FastAPI(title="FastAPI Hello World Example")

@app.get("/")
def hello():
    return {"message": "Hello World"}
