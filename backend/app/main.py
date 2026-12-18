from fastapi import FastAPI

from app.core.config import settings
from app.api.routes import auth, products

app = FastAPI(
    title="InventoryPro API",
    version="1.0.0",
    description="InventoryPro Inventory Management API",
    docs_url="/InventoryAPI",
)

app.include_router(
    products.router,
    prefix="/api",
)
app.include_router(
    auth.router,
    prefix="/api",
)