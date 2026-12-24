"""Read-only catalog API for Sri Krishna Pooja Store."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Sri Krishna Pooja Store API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

PRODUCTS = [
    {"name": "Homam items", "description": "Samithu: aalam, arasu, erukku, nayuruvi, athi and vanni."},
    {"name": "Dhoop, agarbathi and sambrani", "description": ""},
    {"name": "Pooja oils and ghee", "description": ""},
    {"name": "Kumkum, turmeric, sandalwood and vibhuti", "description": ""},
    {"name": "Swami idols and pictures", "description": ""},
    {"name": "Pooja veshti and clothes for deities", "description": ""},
    {"name": "Coconut, camphor and pooja essentials", "description": ""},
    {"name": "Puffed paddy rice", "description": ""},
    {"name": "Pooja vessels and lamps", "description": ""},
    {"name": "Thottil Pillai", "description": ""},
    {"name": "Pooja kits and accessories", "description": ""},
    {"name": "Naivedyam items", "description": "Rice, jaggery, cashews, honey and cardamom."},
]


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "sri-krishna-pooja-store"}


@app.get("/api/products")
def list_products():
    return {"products": PRODUCTS}
