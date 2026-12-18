def test_create_product(client):
    response = client.post(
        "/api/products/",
        json={
            "name": "Wireless Mouse",
            "sku": "ACC-MOUSE-001",
            "category": "Accessories",
            "description": "Wireless optical mouse",
            "price": "299.00",
            "quantity": 50,
            "reorder_level": 10,
            "supplier": "Tech Supplies",
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["name"] == "Wireless Mouse"
    assert data["sku"] == "ACC-MOUSE-001"
    assert data["quantity"] == 50
    assert data["stock_status"] == "In Stock"


def test_get_products(client):
    client.post(
        "/api/products/",
        json={
            "name": "Keyboard",
            "sku": "ACC-KEY-001",
            "category": "Accessories",
            "price": "499.00",
            "quantity": 20,
            "reorder_level": 5,
        },
    )

    response = client.get("/api/products/")

    assert response.status_code == 200

    data = response.json()

    assert data["total"] == 1
    assert data["products"][0]["name"] == "Keyboard"


def test_get_product_by_id(client):
    create_response = client.post(
        "/api/products/",
        json={
            "name": "Monitor",
            "sku": "MON-001",
            "category": "Electronics",
            "price": "2500.00",
            "quantity": 15,
            "reorder_level": 5,
        },
    )

    product_id = create_response.json()["id"]

    response = client.get(f"/api/products/{product_id}")

    assert response.status_code == 200
    assert response.json()["name"] == "Monitor"


def test_update_product(client):
    create_response = client.post(
        "/api/products/",
        json={
            "name": "Mouse",
            "sku": "MOU-001",
            "category": "Accessories",
            "price": "299.00",
            "quantity": 50,
            "reorder_level": 10,
        },
    )

    product_id = create_response.json()["id"]

    response = client.patch(
        f"/api/products/{product_id}",
        json={"quantity": 5},
    )

    assert response.status_code == 200
    assert response.json()["quantity"] == 5
    assert response.json()["stock_status"] == "Low Stock"


def test_delete_product(client):
    create_response = client.post(
        "/api/products/",
        json={
            "name": "Headphones",
            "sku": "AUD-001",
            "category": "Audio",
            "price": "799.00",
            "quantity": 25,
            "reorder_level": 5,
        },
    )

    product_id = create_response.json()["id"]

    response = client.delete(f"/api/products/{product_id}")

    assert response.status_code == 204

    get_response = client.get(f"/api/products/{product_id}")

    assert get_response.status_code == 404