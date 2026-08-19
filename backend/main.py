from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

app = FastAPI(title="AANYA Fashion API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CATEGORIES = [
    {"id": "sarees", "name": "Sarees", "count": 156, "image": "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?w=600&h=800&fit=crop&q=80", "description": "Timeless drapes for every occasion"},
    {"id": "kurtas", "name": "Kurta Sets", "count": 203, "image": "https://images.unsplash.com/photo-1743229995505-d6374996df1c?w=600&h=800&fit=crop&q=80", "description": "Everyday ethnic elegance"},
    {"id": "lehengas", "name": "Lehengas", "count": 89, "image": "https://images.unsplash.com/photo-1746372283841-dbb3838f9935?w=600&h=800&fit=crop&q=80", "description": "Festive & bridal grandeur"},
    {"id": "suits", "name": "Salwar Suits", "count": 134, "image": "https://images.unsplash.com/photo-1759840278381-bf7d5e332050?w=600&h=800&fit=crop&q=80", "description": "Classic Indian grace"},
    {"id": "western", "name": "Western Fusion", "count": 178, "image": "https://images.unsplash.com/photo-1756483509254-3cc48a5a15b2?w=600&h=800&fit=crop&q=80", "description": "Modern Indo-Western style"},
    {"id": "accessories", "name": "Accessories", "count": 245, "image": "https://images.unsplash.com/flagged/photo-1570055349452-29232699cc63?w=600&h=800&fit=crop&q=80", "description": "Complete your look"},
]

PRODUCTS = [
    {"id": 1, "name": "Banarasi Silk Saree", "category": "sarees", "price": 12999, "originalPrice": 18999, "discount": 32, "rating": 4.8, "reviews": 234,
     "image": "https://images.unsplash.com/photo-1618901185975-d59f7091bcfe?w=500&h=650&fit=crop&q=80",
     "images": [
         "https://images.unsplash.com/photo-1618901185975-d59f7091bcfe?w=800&h=1000&fit=crop&q=80",
         "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=1000&fit=crop&q=80",
         "https://images.unsplash.com/flagged/photo-1551854716-8b811be39e7e?w=800&h=1000&fit=crop&q=80",
     ],
     "description": "Exquisite handwoven Banarasi silk saree featuring intricate zari work and traditional motifs. Perfect for weddings and festive occasions.",
     "sizes": ["Free Size"], "colors": ["Red & Gold", "Royal Blue", "Emerald Green", "Magenta"], "fabric": "Pure Silk", "occasion": "Wedding, Festival", "tags": ["bestseller", "trending"], "care": "Dry Clean Only"},

    {"id": 2, "name": "Chanderi Cotton Saree", "category": "sarees", "price": 4999, "originalPrice": 6999, "discount": 29, "rating": 4.5, "reviews": 189,
     "image": "https://images.unsplash.com/photo-1679006831648-7c9ea12e5807?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1679006831648-7c9ea12e5807?w=800&h=1000&fit=crop&q=80"],
     "description": "Lightweight Chanderi cotton saree with delicate hand block prints. Ideal for everyday elegance and office wear.",
     "sizes": ["Free Size"], "colors": ["Ivory & Blue", "Peach", "Mint Green"], "fabric": "Chanderi Cotton", "occasion": "Casual, Office", "tags": ["new"], "care": "Hand Wash"},

    {"id": 3, "name": "Kanchipuram Silk Saree", "category": "sarees", "price": 24999, "originalPrice": 34999, "discount": 29, "rating": 4.9, "reviews": 312,
     "image": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=1000&fit=crop&q=80"],
     "description": "Authentic Kanchipuram silk saree with temple border and rich pallu. A timeless masterpiece for your bridal trousseau.",
     "sizes": ["Free Size"], "colors": ["Maroon & Gold", "Purple & Gold", "Green & Gold"], "fabric": "Pure Kanchipuram Silk", "occasion": "Wedding, Bridal", "tags": ["bestseller", "premium"], "care": "Dry Clean Only"},

    {"id": 4, "name": "Anarkali Kurta Set", "category": "kurtas", "price": 3499, "originalPrice": 5499, "discount": 36, "rating": 4.6, "reviews": 156,
     "image": "https://images.unsplash.com/photo-1525373761544-a828e4bb1674?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1525373761544-a828e4bb1674?w=800&h=1000&fit=crop&q=80"],
     "description": "Flowing Anarkali kurta set with intricate thread embroidery. Comes with matching dupatta and churidar.",
     "sizes": ["XS", "S", "M", "L", "XL", "XXL"], "colors": ["Dusty Rose", "Navy Blue", "Teal"], "fabric": "Georgette", "occasion": "Festival, Party", "tags": ["trending"], "care": "Dry Clean Recommended"},

    {"id": 5, "name": "Chikankari Lucknowi Kurta", "category": "kurtas", "price": 2799, "originalPrice": 3999, "discount": 30, "rating": 4.7, "reviews": 201,
     "image": "https://images.unsplash.com/photo-1745313452052-0e4e341f326c?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1745313452052-0e4e341f326c?w=800&h=1000&fit=crop&q=80"],
     "description": "Hand-embroidered Chikankari kurta from Lucknow with delicate shadow work. A summer wardrobe essential.",
     "sizes": ["S", "M", "L", "XL"], "colors": ["White", "Powder Blue", "Lemon Yellow"], "fabric": "Cotton", "occasion": "Casual, Daily Wear", "tags": ["new", "bestseller"], "care": "Machine Wash"},

    {"id": 6, "name": "Bridal Lehenga Choli", "category": "lehengas", "price": 49999, "originalPrice": 69999, "discount": 29, "rating": 4.9, "reviews": 89,
     "image": "https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?w=800&h=1000&fit=crop&q=80"],
     "description": "Magnificent bridal lehenga with heavy zardozi embroidery, sequin work, and a stunning 3-meter flare. Comes with matching choli and dupatta.",
     "sizes": ["S", "M", "L", "XL"], "colors": ["Bridal Red", "Maroon & Gold"], "fabric": "Raw Silk & Net", "occasion": "Bridal, Wedding", "tags": ["premium", "trending"], "care": "Dry Clean Only"},

    {"id": 7, "name": "Mirror Work Lehenga", "category": "lehengas", "price": 18999, "originalPrice": 27999, "discount": 32, "rating": 4.7, "reviews": 145,
     "image": "https://images.unsplash.com/photo-1724856605022-106d6dd6e842?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1724856605022-106d6dd6e842?w=800&h=1000&fit=crop&q=80"],
     "description": "Vibrant mirror work lehenga with Rajasthani craftsmanship. Perfect for Navratri garba and sangeet celebrations.",
     "sizes": ["S", "M", "L", "XL"], "colors": ["Multi-Color", "Blue & Silver", "Green & Gold"], "fabric": "Dupion Silk", "occasion": "Festival, Navratri, Sangeet", "tags": ["trending"], "care": "Dry Clean Only"},

    {"id": 8, "name": "Palazzo Salwar Suit", "category": "suits", "price": 2999, "originalPrice": 4499, "discount": 33, "rating": 4.4, "reviews": 178,
     "image": "https://images.unsplash.com/photo-1776436817748-f8e10a7e75b0?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1776436817748-f8e10a7e75b0?w=800&h=1000&fit=crop&q=80"],
     "description": "Contemporary palazzo salwar suit with digital print and embroidered neckline. Comfortable and stylish for everyday wear.",
     "sizes": ["S", "M", "L", "XL", "XXL"], "colors": ["Black & White", "Mustard", "Wine"], "fabric": "Rayon", "occasion": "Casual, Office", "tags": ["new"], "care": "Machine Wash"},

    {"id": 9, "name": "Indo-Western Gown", "category": "western", "price": 7999, "originalPrice": 12999, "discount": 38, "rating": 4.6, "reviews": 134,
     "image": "https://images.unsplash.com/photo-1571908599538-7e1e6e92b064?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1571908599538-7e1e6e92b064?w=800&h=1000&fit=crop&q=80"],
     "description": "Stunning Indo-Western gown with cape sleeves and trail. Modern silhouette with traditional embroidery detailing.",
     "sizes": ["XS", "S", "M", "L", "XL"], "colors": ["Wine", "Midnight Blue", "Emerald"], "fabric": "Georgette & Satin", "occasion": "Party, Reception", "tags": ["trending", "new"], "care": "Dry Clean Only"},

    {"id": 10, "name": "Printed Crop Top & Skirt", "category": "western", "price": 1999, "originalPrice": 2999, "discount": 33, "rating": 4.3, "reviews": 210,
     "image": "https://images.unsplash.com/photo-1574847872646-abff244bbd87?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1574847872646-abff244bbd87?w=800&h=1000&fit=crop&q=80"],
     "description": "Trendy printed crop top and flared skirt set with Kalamkari-inspired prints. Perfect fusion of east and west.",
     "sizes": ["XS", "S", "M", "L"], "colors": ["Multi", "Earth Tones", "Blue & White"], "fabric": "Cotton Blend", "occasion": "Casual, Brunch", "tags": ["new"], "care": "Machine Wash"},

    {"id": 11, "name": "Kundan Necklace Set", "category": "accessories", "price": 4499, "originalPrice": 6999, "discount": 36, "rating": 4.8, "reviews": 289,
     "image": "https://images.unsplash.com/photo-1600862754152-80a263dd564f?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1600862754152-80a263dd564f?w=800&h=1000&fit=crop&q=80"],
     "description": "Handcrafted Kundan necklace set with matching earrings and maang tikka. Premium quality with meenakari work on the reverse.",
     "sizes": ["One Size"], "colors": ["Gold & Green", "Gold & Red", "Gold & Blue"], "fabric": "Brass & Kundan", "occasion": "Wedding, Festival", "tags": ["bestseller"], "care": "Store in pouch, avoid moisture"},

    {"id": 12, "name": "Oxidized Jhumka Earrings", "category": "accessories", "price": 899, "originalPrice": 1499, "discount": 40, "rating": 4.5, "reviews": 456,
     "image": "https://images.unsplash.com/photo-1762686130435-897de4b26aac?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1762686130435-897de4b26aac?w=800&h=1000&fit=crop&q=80"],
     "description": "Statement oxidized silver jhumka earrings with ghungroo detailing. Lightweight and comfortable for all-day wear.",
     "sizes": ["One Size"], "colors": ["Oxidized Silver", "Dual Tone"], "fabric": "German Silver", "occasion": "Casual, Festival", "tags": ["bestseller", "trending"], "care": "Wipe with dry cloth"},

    {"id": 13, "name": "Block Print Kurti", "category": "kurtas", "price": 1299, "originalPrice": 1999, "discount": 35, "rating": 4.4, "reviews": 321,
     "image": "https://images.unsplash.com/photo-1741847639057-b51a25d42892?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1741847639057-b51a25d42892?w=800&h=1000&fit=crop&q=80"],
     "description": "Jaipur hand block printed cotton kurti with side slits. Breathable fabric perfect for Indian summers.",
     "sizes": ["S", "M", "L", "XL", "XXL"], "colors": ["Indigo", "Red & White", "Yellow"], "fabric": "Pure Cotton", "occasion": "Daily Wear, Office", "tags": ["new", "bestseller"], "care": "Machine Wash Cold"},

    {"id": 14, "name": "Georgette Sharara Set", "category": "suits", "price": 5999, "originalPrice": 8999, "discount": 33, "rating": 4.6, "reviews": 167,
     "image": "https://images.unsplash.com/photo-1780247585190-343fbb738c67?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1780247585190-343fbb738c67?w=800&h=1000&fit=crop&q=80"],
     "description": "Elegant georgette sharara set with sequin and thread embroidery. Flattering silhouette with comfortable wide-leg pants.",
     "sizes": ["S", "M", "L", "XL"], "colors": ["Blush Pink", "Sea Green", "Lavender"], "fabric": "Faux Georgette", "occasion": "Party, Festive", "tags": ["trending"], "care": "Dry Clean"},

    {"id": 15, "name": "Designer Potli Bag", "category": "accessories", "price": 1299, "originalPrice": 1999, "discount": 35, "rating": 4.3, "reviews": 198,
     "image": "https://images.unsplash.com/photo-1598552105309-9243044d2002?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1598552105309-9243044d2002?w=800&h=1000&fit=crop&q=80"],
     "description": "Embroidered velvet potli bag with pearl handle and tassel detailing. The perfect accessory for ethnic outfits.",
     "sizes": ["One Size"], "colors": ["Maroon", "Navy", "Emerald"], "fabric": "Velvet", "occasion": "Wedding, Party", "tags": ["new"], "care": "Spot Clean"},

    {"id": 16, "name": "Pashmina Shawl", "category": "accessories", "price": 8999, "originalPrice": 14999, "discount": 40, "rating": 4.9, "reviews": 278,
     "image": "https://images.unsplash.com/photo-1759355346769-bc38a7c3e5e5?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1759355346769-bc38a7c3e5e5?w=800&h=1000&fit=crop&q=80"],
     "description": "Authentic Kashmiri pashmina shawl with intricate sozni embroidery. Luxuriously soft and warm — a timeless investment piece.",
     "sizes": ["Free Size"], "colors": ["Natural Ivory", "Soft Pink", "Deep Teal"], "fabric": "100% Pashmina Wool", "occasion": "Winter, Formal", "tags": ["premium", "bestseller"], "care": "Dry Clean Only"},

    {"id": 17, "name": "Cotton Straight Kurta", "category": "kurtas", "price": 999, "originalPrice": 1599, "discount": 37, "rating": 4.2, "reviews": 534,
     "image": "https://images.unsplash.com/photo-1760287363878-1a09af715b80?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1760287363878-1a09af715b80?w=800&h=1000&fit=crop&q=80"],
     "description": "Comfortable cotton straight-cut kurta with mandarin collar. Minimalist design for the modern Indian woman.",
     "sizes": ["S", "M", "L", "XL", "XXL", "3XL"], "colors": ["White", "Black", "Olive", "Rust"], "fabric": "Cotton", "occasion": "Daily, Office", "tags": ["bestseller"], "care": "Machine Wash"},

    {"id": 18, "name": "Embroidered Dupatta", "category": "accessories", "price": 1499, "originalPrice": 2499, "discount": 40, "rating": 4.6, "reviews": 345,
     "image": "https://images.unsplash.com/photo-1762780700690-3fbb53fcd4e5?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1762780700690-3fbb53fcd4e5?w=800&h=1000&fit=crop&q=80"],
     "description": "Phulkari embroidered dupatta from Punjab. Vibrant threadwork on georgette base — elevates any simple kurta.",
     "sizes": ["Free Size"], "colors": ["Multi-Color", "Red", "Yellow"], "fabric": "Georgette", "occasion": "Festival, Daily", "tags": ["trending"], "care": "Hand Wash"},

    {"id": 19, "name": "Velvet Lehenga Set", "category": "lehengas", "price": 34999, "originalPrice": 49999, "discount": 30, "rating": 4.8, "reviews": 76,
     "image": "https://images.unsplash.com/photo-1668371679302-a8ec781e876e?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1668371679302-a8ec781e876e?w=800&h=1000&fit=crop&q=80"],
     "description": "Luxurious velvet lehenga with golden zari border and matching raw silk blouse. Royal elegance for reception night.",
     "sizes": ["S", "M", "L"], "colors": ["Royal Blue & Gold", "Wine & Gold"], "fabric": "Velvet & Raw Silk", "occasion": "Reception, Sangeet", "tags": ["premium"], "care": "Dry Clean Only"},

    {"id": 20, "name": "Ruffle Saree", "category": "sarees", "price": 6999, "originalPrice": 9999, "discount": 30, "rating": 4.5, "reviews": 198,
     "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&h=650&fit=crop&q=80",
     "images": ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=1000&fit=crop&q=80"],
     "description": "Contemporary ruffle saree in premium lycra georgette. Pre-stitched for easy draping — ready in 5 minutes!",
     "sizes": ["Free Size"], "colors": ["Peach", "Black", "Wine", "Teal"], "fabric": "Lycra Georgette", "occasion": "Party, Cocktail", "tags": ["new", "trending"], "care": "Hand Wash"},
]

TESTIMONIALS = [
    {"id": 1, "name": "Priya Sharma", "location": "Mumbai", "rating": 5, "text": "Absolutely in love with my Banarasi saree! The quality is outstanding and the zari work is exquisite. Received so many compliments at my sister's wedding.", "avatar": "PS"},
    {"id": 2, "name": "Anjali Reddy", "location": "Hyderabad", "rating": 5, "text": "The Chikankari kurta is perfect for summer. Lightweight, beautiful embroidery, and true to size. Will definitely order more!", "avatar": "AR"},
    {"id": 3, "name": "Meera Patel", "location": "Ahmedabad", "rating": 4, "text": "Ordered the mirror work lehenga for Navratri. It was stunning! The delivery was quick and packaging was premium. Great experience overall.", "avatar": "MP"},
    {"id": 4, "name": "Kavita Singh", "location": "Delhi", "rating": 5, "text": "Best online shopping experience for ethnic wear. The size guide was accurate and the fabric quality exceeded my expectations. My go-to store now!", "avatar": "KS"},
    {"id": 5, "name": "Roshni Kapoor", "location": "Bangalore", "rating": 5, "text": "The bridal lehenga was a dream come true! Custom fitting was perfect. Thank you AANYA for making my special day even more beautiful.", "avatar": "RK"},
    {"id": 6, "name": "Deepa Nair", "location": "Kochi", "rating": 4, "text": "Love the fusion collection. The Indo-Western gown is perfect for cocktail parties. Modern yet rooted in Indian aesthetics. Beautiful!", "avatar": "DN"},
]


@app.get("/api/products")
def get_products(
    category: Optional[str] = None,
    search: Optional[str] = None,
    sort: Optional[str] = None,
    min_price: Optional[int] = None,
    max_price: Optional[int] = None,
    tag: Optional[str] = None,
):
    results = PRODUCTS[:]
    if category:
        results = [p for p in results if p["category"] == category]
    if search:
        q = search.lower()
        results = [p for p in results if q in p["name"].lower() or q in p["description"].lower() or q in p["category"].lower() or q in p.get("fabric", "").lower()]
    if min_price is not None:
        results = [p for p in results if p["price"] >= min_price]
    if max_price is not None:
        results = [p for p in results if p["price"] <= max_price]
    if tag:
        results = [p for p in results if tag in p.get("tags", [])]
    if sort == "price_low":
        results.sort(key=lambda x: x["price"])
    elif sort == "price_high":
        results.sort(key=lambda x: x["price"], reverse=True)
    elif sort == "rating":
        results.sort(key=lambda x: x["rating"], reverse=True)
    elif sort == "discount":
        results.sort(key=lambda x: x["discount"], reverse=True)
    elif sort == "newest":
        results = [p for p in results if "new" in p.get("tags", [])] + [p for p in results if "new" not in p.get("tags", [])]
    return {"products": results, "total": len(results)}


@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    for p in PRODUCTS:
        if p["id"] == product_id:
            related = [r for r in PRODUCTS if r["category"] == p["category"] and r["id"] != p["id"]][:4]
            return {**p, "related": related}
    return {"error": "Product not found"}


@app.get("/api/categories")
def get_categories():
    return {"categories": CATEGORIES}


@app.get("/api/featured")
def get_featured():
    featured = [p for p in PRODUCTS if "bestseller" in p.get("tags", []) or "trending" in p.get("tags", [])]
    return {"products": featured[:8]}


@app.get("/api/new-arrivals")
def get_new_arrivals():
    new = [p for p in PRODUCTS if "new" in p.get("tags", [])]
    return {"products": new[:8]}


@app.get("/api/testimonials")
def get_testimonials():
    return {"testimonials": TESTIMONIALS}
