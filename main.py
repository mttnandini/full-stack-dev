from fastapi import FastAPI
from pydantic import BaseModel


app = FastAPI()


class DiscountRequest(BaseModel):
    original_price: float
    discount_percent: float


@app.get("/")
def read_root():
    return {"message": "FastAPI discount service is running"}


@app.post("/calculate-discount")
def calculate_discount(request: DiscountRequest):
    discount_amount = request.original_price * request.discount_percent / 100
    final_price = request.original_price - discount_amount

    return {
        "original_price": request.original_price,
        "discount_percent": request.discount_percent,
        "final_price": final_price,
    }
