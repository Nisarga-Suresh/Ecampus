import React, { useState, useEffect } from "react";

// Top-level component managing all pages and cart state
const FoodJuiceCartApp = () => {
  // Current page: menu, cart, payment, confirmation
  const [currentPage, setCurrentPage] = useState("menu");
  const [orderData, setOrderData] = useState(null);

  // Cart state managed here (no context)
  const [cartItems, setCartItems] = useState([]);

  // Add to cart handler
  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  // Remove from cart handler
  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  // Update quantity handler (+1 / -1)
  const updateQuantity = (itemId, change) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.id === itemId) {
            const newQty = i.quantity + change;
            if (newQty < 1) return null;
            return { ...i, quantity: newQty };
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  // Get total number of items in cart
  const getCartCount = () => {
    return cartItems.reduce((sum, i) => sum + i.quantity, 0);
  };

  // Handler for changing page and optionally passing order data
  const handleSetCurrentPage = (page, data = null) => {
    setCurrentPage(page);
    if (data) {
      setOrderData(data);
    }
  };

  // Show current page component
  return (
    <>
      {currentPage === "menu" && (
        <FoodJuiceCartPage
          setCurrentPage={handleSetCurrentPage}
          addToCart={addToCart}
          getCartCount={getCartCount}
        />
      )}
      {currentPage === "cart" && (
        <CartPage
          setCurrentPage={handleSetCurrentPage}
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
        />
      )}
      {currentPage === "payment" && (
        <PaymentPage setCurrentPage={handleSetCurrentPage} orderData={orderData} />
      )}
      {currentPage === "confirmation" && (
        <OrderConfirmationPage
          setCurrentPage={handleSetCurrentPage}
          orderData={orderData}
        />
      )}
    </>
  );
};

// Food/Juice Menu Page Component
const FoodJuiceCartPage = ({ setCurrentPage, addToCart, getCartCount }) => {
  const [selectedCategory, setSelectedCategory] = useState("fresh-juices");
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const cartCount = getCartCount();

  const categories = [
    { id: "fresh-juices", name: "Fresh Fruit Juices", icon: "🍊" },
    { id: "smoothies", name: "Smoothies & Shakes", icon: "🥤" },
    { id: "chinese", name: "Chinese Food", icon: "🥢" },
    { id: "snacks", name: "Snacks and Chats", icon: "🍟" },
    { id: "beverages", name: "Hot & Cold Beverages", icon: "☕" },
  ];

  const menuItems = {
    "fresh-juices": [
      {
        id: 1,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice, rich in Vitamin C and natural sweetness",
        price: 45,
        category: "Fresh Fruit Juices",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrZGWq4LePkr9_aZWnGOCW6_CNVm62j6r5tZZbo_NhiRLE2CsSGygxG5AL1PXL1QHbpuw&usqp=CAU",
      },
      {
        id: 2,
        name: "Apple Juice",
        description: "Pure apple juice made from fresh apples, no added sugar",
        price: 40,
        category: "Fresh Fruit Juices",
        image: "https://reciperahasya.com/wp-content/uploads/2024/09/apple-juice-recipe-without-juicer.jpg",
      },
      {
        id: 3,
        name: "Pomegranate Juice",
        description: "Antioxidant-rich pomegranate juice, fresh and healthy",
        price: 60,
        category: "Fresh Fruit Juices",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Fke5VyJ6OVDdjEouS_gcsBdhV-RGBvUqIA&s",
      },
      {
        id: 4,
        name: "Watermelon Juice",
        description: "Refreshing watermelon juice, perfect for hot days",
        price: 35,
        category: "Fresh Fruit Juices",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOrEq7yzQnD21OQtmrvcMC98iV164cCs5rTQ&s",
      },
      {
        id: 5,
        name: "Pineapple Juice",
        description: "Tropical pineapple juice, sweet and tangy flavor",
        price: 50,
        category: "Fresh Fruit Juices",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvLpC3awV_dFJpBHwbmRnEU8xEdEM3tO0FsOlEj5AOi9ZdzJJP5GQS9S-8D1JlyeL66So&usqp=CAU",
      },
      {
        id: 6,
        name: "Mixed Fruit Juice",
        description: "Blend of seasonal fruits, packed with vitamins and minerals",
        price: 55,
        category: "Fresh Fruit Juices",
        image: "https://static.vecteezy.com/system/resources/thumbnails/055/149/531/small/ripe-tropical-fruits-surround-a-glass-of-mango-lime-juice-radiating-summer-vibes-photo.jpg",
      },
    ],
    smoothies: [
      {
        id: 7,
        name: "Mango Smoothie",
        description: "Creamy mango smoothie with yogurt and honey",
        price: 70,
        category: "Smoothies & Shakes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQce_RlITgFTHvtCL6J9X4MezeEyBQ0Lw3Ww&s",
      },
      {
        id: 8,
        name: "Banana Shake",
        description: "Rich banana shake with milk, nuts and a touch of vanilla",
        price: 65,
        category: "Smoothies & Shakes",
        image: "https://yoursmoothieguide.com/wp-content/uploads/2022/01/Banana-Milkshake-5-1.jpg",
      },
      {
        id: 9,
        name: "Strawberry Smoothie",
        description: "Fresh strawberry smoothie with yogurt and mint",
        price: 75,
        category: "Smoothies & Shakes",
        image: "https://www.dinneratthezoo.com/wp-content/uploads/2018/05/strawberry-banana-smoothie-4.jpg",
      },
      {
        id: 10,
        name: "Chocolate Milkshake",
        description: "Thick chocolate milkshake topped with whipped cream",
        price: 80,
        category: "Smoothies & Shakes",
        image: "https://www.sharmispassions.com/wp-content/uploads/2012/07/chocolate-milkshake1.jpg",
      },
      {
        id: 11,
        name: "Avocado Smoothie",
        description: "Healthy avocado smoothie with honey and lime",
        price: 85,
        category: "Smoothies & Shakes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7r0sfdwttUMv6x0rRJ4CNM7Ywqrb4gFPj9UHh9Em0Hcv8rP0G3xDkf2uWjT91OWNAOHI&usqp=CAU",
      },
    ],
    chinese: [
      {
        id: 12,
        name: "Veg Fried Rice Combo",
        description: "Veg Fried Rice + Manchurian + Spring Roll + Soup",
        price: 170,
        category: "Chinese Food",
        image: "https://www.visualsstock.com/images/Low/3/AK36415.jpg",
      },
      {
        id: 13,
        name: "Hakka Noodles Special",
        description: "Hakka Noodles + Chilli Paneer + Veg Soup + Fortune Cookie",
        price: 160,
        category: "Chinese Food",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVH4bfdyl1hM7H-ThEHcst1Ci7YWkCbHjxjDF5jizEY36G9czuVmKIV4ib21phjixlrEE&usqp=CAU",
      },
      {
        id: 14,
        name: "Schezwan Rice Meal",
        description: "Schezwan Rice + Gobi Manchurian + Hot & Sour Soup",
        price: 180,
        category: "Chinese Food",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe5TW5USCuYSi6HY2b8NgO5-bUTNpn4q-eiA&s",
      },
      {
        id: 15,
        name: "Chowmein Combo",
        description: "Veg Chowmein + Spring Roll + Manchow Soup + Cold Drink",
        price: 150,
        category: "Chinese Food",
        image: "https://media.istockphoto.com/id/483137365/photo/asian-chow-mein-noodles.jpg?s=612x612&w=0&k=20&c=aVkPKpDkiAM7CxTFinQBax0i-nm-ybzWimrJRyPePcg=",
      },
      {
        id: 16,
        name: "Sweet & Sour Meal",
        description: "Sweet & Sour Vegetables + Fried Rice + Soup + Prawn Crackers",
        price: 190,
        category: "Chinese Food",
        image: "https://www.kitchensanctuary.com/wp-content/uploads/2022/02/Sweet-and-Sour-Vegetables-square-FS-19.jpg",
      },
    ],
    snacks: [
      {
        id: 17,
        name: "Samosa Chat",
        description: "2 Samosa + Chole + Chutney + Onion + Sev",
        price: 60,
        category: "Snacks and Chats",
        image: "https://cdn.zeptonow.com/production///tr:w-600,ar-100-100,pr-true,f-auto,q-80/web/recipes/samosa-chaat.png",
      },
      {
        id: 18,
        name: "Pav Bhaji",
        description: "2 Pav + Bhaji + Butter + Onion + Lemon + Pickle",
        price: 80,
        category: "Snacks and Chats",
        image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Instant-Pot-Mumbai-Pav-Bhaji.jpg",
      },
      {
        id: 19,
        name: "Vada Pav Combo",
        description: "2 Vada Pav + Green Chutney + Fried Chilli + Tea",
        price: 50,
        category: "Snacks and Chats",
        image: "https://www.shutterstock.com/image-photo/spicy-potato-fritter-bun-popular-600nw-2508467119.jpg",
      },
      {
        id: 20,
        name: "Momos Platter",
        description: "8 Veg Momos + Spicy Chutney + Soup + Salad",
        price: 90,
        category: "Snacks and Chats",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAd19d9_SQxQhefuLQqzPIHcdADQkgnjJ5qdwuRov2kk-jL3F2RXt-Ac4ggLYYTIJ6YXo&usqp=CAU",
      },
      {
        id: 21,
        name: "Sandwich Combo",
        description: "Grilled Sandwich + French Fries + Ketchup + Cold Drink",
        price: 70,
        category: "Snacks and Chats",
        image: "https://i.pinimg.com/originals/7e/ff/a8/7effa8f98a79e85f11d2b4e2dc07acc8.jpg",
      },
    ],
    beverages: [
      {
        id: 22,
        name: "Fresh Lime Soda",
        description: "Fresh Lime + Soda + Mint + Salt/Sugar + Ice",
        price: 40,
        category: "Hot & Cold Beverages",
        image: "https://singhbakers.com/wp-content/uploads/2024/09/Add-a-little-bit-of-body-text-14.png",
      },
      {
        id: 23,
        name: "Mango Lassi",
        description: "Fresh Mango Pulp + Yogurt + Sugar + Cardamom + Ice",
        price: 60,
        category: "Hot & Cold Beverages",
        image:"https://www.cubesnjuliennes.com/wp-content/uploads/2019/05/Healthy-Mango-Lassi-Recipe.jpg",
      },
      {
        id: 24,
        name: "Filter Coffee",
        description: "South Indian Filter Coffee + Milk + Sugar",
        price: 30,
        category: "Hot & Cold Beverages",
        image: "https://www.vegrecipesofindia.com/wp-content/uploads/2016/09/filter-coffee-recipe-south-indian.jpg",
      },
      {
        id: 25,
        name: "Masala Chai",
        description: "Indian Spiced Tea + Milk + Ginger + Cardamom",
        price: 25,
        category: "Hot & Cold Beverages",
        image: "https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL2NoYWkuanBnIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjo4Mjh9fX0=",
      },
      {
        id: 26,
        name: "Iced Tea",
        description: "Refreshing iced tea with lemon and mint",
        price: 45,
        category: "Hot & Cold Beverages",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmTidfL3PbIv6aC9ZIiBuu1JBCaTomjz2SbHNYktlUrTvjuiz-mGToU0hKkzR96iz8X4k&usqp=CAU",
      },
    ],
  };

  // Add to cart handler with alert
  const handleAddToCart = (item) => {
    addToCart(item);
    setAlertMessage(`${item.name} added to cart!`);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
  };

  return (
    <>
      <style>{`
      .container {
        min-height: 100vh;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        font-family: system-ui, -apple-system, sans-serif;
        color: white;
      }
      .header {
        background: linear-gradient(135deg, #3b82f6, #10b981);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .header-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        margin: 0;
      }
      .cart-container {
        position: relative;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      .cart-container:hover {
        background: rgba(255,255,255,0.3);
      }
      .cart-icon {
        font-size: 1.25rem;
        color: white;
      }
      .cart-badge {
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ef4444;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.75rem;
        font-weight: bold;
      }
      .main-content {
        display: flex;
        min-height: calc(100vh - 80px);
      }
      .sidebar {
        width: 280px;
        background: rgba(15,23,42,0.95);
        backdrop-filter: blur(12px);
        border-right: 1px solid #475569;
        padding: 1rem 0;
        overflow-y: auto;
      }
      .category-item {
        padding: 1rem 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        border-left: 4px solid transparent;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: #cbd5e1;
      }
      .category-item:hover {
        background: rgba(59,130,246,0.1);
        color: #60a5fa;
        transform: translateX(4px);
      }
      .category-item.active {
        background: linear-gradient(90deg, rgba(59,130,246,0.2), rgba(16,185,129,0.2));
        border-left-color: #60a5fa;
        color: #60a5fa;
      }
      .category-icon {
        font-size: 1.25rem;
      }
      .category-name {
        font-size: 0.95rem;
        font-weight: 500;
      }
      .content-area {
        flex: 1;
        padding: 2rem;
        overflow-y: auto;
      }
      .items-grid {
        display: grid;
        gap: 1.5rem;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }
      .menu-item {
        background: rgba(30,41,59,0.8);
        backdrop-filter: blur(12px);
        border-radius: 1rem;
        padding: 1.5rem;
        border: 1px solid #475569;
        display: flex;
        gap: 1.5rem;
        transition: all 0.3s ease;
      }
      .menu-item:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 25px rgba(59,130,246,0.15);
        border-color: #60a5fa;
      }
      .item-image {
        width: 120px;
        height: 120px;
        border-radius: 0.75rem;
        object-fit: cover;
        flex-shrink: 0;
      }
      .item-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .item-name {
        font-size: 1.25rem;
        font-weight: bold;
        color: white;
        margin: 0;
        margin-bottom: 0.5rem;
      }
      .item-description {
        color: #cbd5e1;
        font-size: 0.95rem;
        line-height: 1.5;
        margin-bottom: 1rem;
      }
      .item-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .item-price {
        font-size: 1.5rem;
        font-weight: bold;
        color: #60a5fa;
      }
      .add-button {
        background: linear-gradient(135deg, #ef4444, #dc2626);
        border: none;
        border-radius: 2rem;
        padding: 0.75rem 1.5rem;
        color: white;
        font-size: 1rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .add-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(239,68,68,0.4);
      }
      .alert {
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 2rem;
        border-radius: 2rem;
        box-shadow: 0 8px 25px rgba(16,185,129,0.4);
        z-index: 100;
        font-size: 1rem;
        font-weight: bold;
        opacity: ${showAlert ? 1 : 0};
        visibility: ${showAlert ? "visible" : "hidden"};
        transition: all 0.3s ease;
      }
      .back-button {
        background: rgba(255,255,255,0.2);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: white;
        font-size: 1.25rem;
        transition: all 0.3s ease;
      }
      .back-button:hover {
        background: rgba(255,255,255,0.3);
      }
      @media (max-width: 768px) {
        .sidebar {
          width: 100%;
          position: fixed;
          top: 80px;
          left: 0;
          height: calc(100vh - 80px);
          z-index: 40;
          transform: translateX(-100%);
        }
        .sidebar.open {
          transform: translateX(0);
        }
        .main-content {
          flex-direction: column;
        }
        .content-area {
          padding: 1rem;
        }
        .menu-item {
          flex-direction: column;
          text-align: center;
        }
        .item-image {
          width: 100%;
          height: 200px;
          margin-bottom: 1rem;
        }
      }
      `}</style>

      <div className="container">
        <div className="alert">{alertMessage}</div>

        <header className="header">
          <button
            className="back-button"
            onClick={() => alert("Welcome to DSCE Food/Juice Cart!")}
            title="Home"
          >
            🏠
          </button>
          <h1 className="header-title">DSCE Food/Juice Cart</h1>
          <div className="cart-container" onClick={() => setCurrentPage("cart")} title="Go to Cart">
            <span className="cart-icon">🛒</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
        </header>

        <div className="main-content">
          <div className="sidebar">
            {categories.map((category) => (
              <div
                key={category.id}
                className={`category-item ${selectedCategory === category.id ? "active" : ""}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </div>
            ))}
          </div>
          <div className="content-area">
            <div className="items-grid">
              {menuItems[selectedCategory]?.map((item) => (
                <div key={item.id} className="menu-item">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <div>
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-description">{item.description}</p>
                    </div>
                    <div className="item-footer">
                      <span className="item-price">₹{item.price}/-</span>
                      <button className="add-button" onClick={() => handleAddToCart(item)}>
                        Add +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Cart Page Component
const CartPage = ({ setCurrentPage, cartItems, removeFromCart, updateQuantity }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    studentId: "",
    phone: "",
    email: "",
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const deliveryCharge = 20; // Fixed ₹20 delivery charge
  const total = subtotal + tax + deliveryCharge;

  const handleQuantityChange = (id, change) => {
    updateQuantity(id, change);
  };

  const handleRemoveItem = (id) => {
    removeFromCart(id);
  };

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleProceedToPay = () => {
    if (!customerInfo.name || !customerInfo.studentId || !customerInfo.phone) {
      alert("Please fill in all required fields!");
      return;
    }
    const orderData = {
      subtotal,
      tax,
      deliveryCharge,
      total,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      customerInfo,
      items: cartItems,
    };
    setCurrentPage("payment", orderData);
  };

  if (cartItems.length === 0) {
    return (
      <>
        <style>{`
          .container {
            min-height: 100vh;
            background: linear-gradient(135deg, #0f172a, #1e293b);
            font-family: system-ui, -apple-system, sans-serif;
            color: white;
          }
          .header {
            background: linear-gradient(135deg, #3b82f6, #10b981);
            padding: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            position: sticky;
            top: 0;
            z-index: 50;
          }
          .header-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: white;
            margin: 0;
          }
          .back-button {
            background: rgba(255,255,255,0.2);
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: white;
            font-size: 1.25rem;
            transition: all 0.3s ease;
          }
          .back-button:hover {
            background: rgba(255,255,255,0.3);
          }
          .cart-count {
            background: rgba(255,255,255,0.2);
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            font-weight: bold;
          }
          .main-content {
            padding: 2rem;
            max-width: 1200px;
            margin: 0 auto;
          }
          .cart-section {
            background: rgba(30,41,59,0.8);
            backdrop-filter: blur(12px);
            border-radius: 1rem;
            padding: 2rem;
            border: 1px solid #475569;
            margin-bottom: 2rem;
          }
          .empty-cart {
            text-align: center;
            padding: 3rem;
            color: #94a3b8;
          }
          .empty-cart-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
          }
          .empty-cart-text {
            font-size: 1.25rem;
            margin-bottom: 1rem;
          }
        `}</style>
        <div className="container">
          <header className="header">
            <button className="back-button" onClick={() => setCurrentPage("menu")}>
              ←
            </button>
            <h1 className="header-title">Your Cart</h1>
            <div className="cart-count">0</div>
          </header>
          <div className="main-content">
            <div className="cart-section">
              <div className="empty-cart">
                <div className="empty-cart-icon">🛒</div>
                <div className="empty-cart-text">Your cart is empty</div>
                <p>Add some refreshing drinks and snacks from our menu!</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Cart with items
  return (
    <>
      <style>{`
      .container {
        min-height: 100vh;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        font-family: system-ui, -apple-system, sans-serif;
        color: white;
      }
      .header {
        background: linear-gradient(135deg, #3b82f6, #10b981);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .header-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        margin: 0;
      }
      .back-button {
        background: rgba(255,255,255,0.2);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: white;
        font-size: 1.25rem;
        transition: all 0.3s ease;
      }
      .back-button:hover {
        background: rgba(255,255,255,0.3);
      }
      .cart-count {
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
        font-weight: bold;
      }
      .main-content {
        padding: 2rem;
        max-width: 1200px;
        margin: 0 auto;
      }
      .cart-section {
        background: rgba(30,41,59,0.8);
        backdrop-filter: blur(12px);
        border-radius: 1rem;
        padding: 2rem;
        border: 1px solid #475569;
        margin-bottom: 2rem;
      }
      .section-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: #60a5fa;
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .cart-item {
        background: rgba(15,23,42,0.8);
        border-radius: 0.75rem;
        padding: 1.5rem;
        margin-bottom: 1rem;
        border: 1px solid #334155;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .item-info {
        flex: 1;
      }
      .item-name {
        font-size: 1.25rem;
        font-weight: bold;
        color: white;
        margin-bottom: 0.5rem;
      }
      .item-description {
        color: #cbd5e1;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
      }
      .item-category {
        color: #10b981;
        font-size: 0.8rem;
        font-weight: 500;
      }
      .item-controls {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: rgba(59,130,246,0.2);
        border-radius: 2rem;
        padding: 0.5rem;
      }
      .quantity-btn {
        background: #3b82f6;
        border: none;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
        font-weight: bold;
      }
      .quantity-btn:hover {
        background: #2563eb;
      }
      .quantity-display {
        min-width: 30px;
        text-align: center;
        font-weight: bold;
        color: white;
      }
      .item-total {
        font-size: 1.25rem;
        font-weight: bold;
        color: #10b981;
        min-width: 80px;
        text-align: right;
      }
      .remove-btn {
        background: #ef4444;
        border: none;
        border-radius: 0.5rem;
        padding: 0.5rem 1rem;
        color: white;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s ease;
      }
      .remove-btn:hover {
        background: #dc2626;
      }
      .customer-form {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
      }
      .input-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .input-label {
        color: #cbd5e1;
        font-size: 0.9rem;
        font-weight: 500;
      }
      .input-field {
        background: rgba(15,23,42,0.8);
        border: 1px solid #475569;
        border-radius: 0.5rem;
        padding: 0.75rem;
        color: white;
        font-size: 1rem;
        transition: all 0.3s ease;
        outline: none;
      }
      .input-field:focus {
        border-color: #60a5fa;
        box-shadow: 0 0 0 2px rgba(96,165,250,0.2);
      }
      .bill-summary {
        background: rgba(15,23,42,0.9);
        border-radius: 0.75rem;
        padding: 1.5rem;
        border: 1px solid #334155;
      }
      .bill-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
        border-bottom: 1px solid #334155;
      }
      .bill-row-total {
        border-bottom: 2px solid #60a5fa;
        font-size: 1.25rem;
        font-weight: bold;
        color: #60a5fa;
      }
      .proceed-button {
        background: linear-gradient(135deg, #10b981, #059669);
        border: none;
        border-radius: 2rem;
        padding: 1rem 2rem;
        color: white;
        font-size: 1.125rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        width: 100%;
        margin-top: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .proceed-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(16,185,129,0.4);
      }
      @media (max-width: 768px) {
        .main-content {
          padding: 1rem;
        }
        .cart-item {
          flex-direction: column;
          gap: 1rem;
          text-align: center;
        }
        .item-controls {
          justify-content: center;
        }
        .customer-form {
          grid-template-columns: 1fr;
        }
      }
      `}</style>

      <div className="container">
        <header className="header">
          <button className="back-button" onClick={() => setCurrentPage("menu")}>
            ←
          </button>
          <h1 className="header-title">Your Cart</h1>
          <div className="cart-count">{cartItems.length}</div>
        </header>
        <div className="main-content">
          <div className="cart-section">
            <h2 className="section-title">🥤 Order Items ({cartItems.length})</h2>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-description">{item.description}</div>
                  <div className="item-category">{item.category}</div>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <div className="item-total">₹{item.price * item.quantity}/-</div>
                  <button className="remove-btn" onClick={() => handleRemoveItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-section">
            <h2 className="section-title">👤 Customer Information</h2>
            <div className="customer-form">
              <div className="input-group">
                <label className="input-label" htmlFor="name">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="studentId">
                  Student ID *
                </label>
                <input
                  id="studentId"
                  type="text"
                  name="studentId"
                  value={customerInfo.studentId}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter your student ID"
                  required
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="phone">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="email">
                  Email (Optional)
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={customerInfo.email}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter your email"
                />
              </div>
            </div>
          </div>

          <div className="cart-section">
            <h2 className="section-title">💰 Bill Summary</h2>
            <div className="bill-summary">
              <div className="bill-row">
                <span>Subtotal ({cartItems.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                <span>₹{subtotal}/-</span>
              </div>
              <div className="bill-row">
                <span>GST (5%)</span>
                <span>₹{tax}/-</span>
              </div>

              <div className="bill-row bill-row-total">
                <span>Total Amount</span>
                <span>₹{total}/-</span>
              </div>
            </div>

            <button className="proceed-button" onClick={handleProceedToPay}>
              Proceed to Pay - ₹{total}/-
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// Payment Page Component
const PaymentPage = ({ setCurrentPage, orderData }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("upi");
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardName: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    { id: "upi", name: "UPI Payment", icon: "📱", description: "Pay using UPI ID" },
    { id: "card", name: "Credit/Debit Card", icon: "💳", description: "Pay using your card" },
    { id: "cod", name: "Cash on Delivery", icon: "💵", description: "Pay when you receive" },
  ];

  const handleInputChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handlePayment = () => {
    if (selectedPaymentMethod === "upi" && !paymentDetails.upiId) {
      alert("Please enter your UPI ID");
      return;
    }
    if (selectedPaymentMethod === "card") {
      if (
        !paymentDetails.cardNumber ||
        !paymentDetails.cardExpiry ||
        !paymentDetails.cardCvv ||
        !paymentDetails.cardName
      ) {
        alert("Please fill in all card details");
        return;
      }
    }

    setIsProcessing(true);
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentPage("confirmation", orderData);
    }, 3000);
  };

  return (
    <>
      <style>{`
      .container {
        min-height: 100vh;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        font-family: system-ui, -apple-system, sans-serif;
        color: white;
      }
      .header {
        background: linear-gradient(135deg, #3b82f6, #10b981);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .header-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        margin: 0;
      }
      .back-button {
        background: rgba(255,255,255,0.2);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: white;
        font-size: 1.25rem;
        transition: all 0.3s ease;
      }
      .back-button:hover {
        background: rgba(255,255,255,0.3);
      }
      .main-content {
        padding: 2rem;
        max-width: 800px;
        margin: 0 auto;
      }
      .section {
        background: rgba(30,41,59,0.8);
        backdrop-filter: blur(12px);
        border-radius: 1rem;
        padding: 2rem;
        border: 1px solid #475569;
        margin-bottom: 2rem;
      }
      .section-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: #60a5fa;
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .payment-method {
        background: rgba(15,23,42,0.8);
        border: 2px solid #334155;
        border-radius: 0.75rem;
        padding: 1.5rem;
        margin-bottom: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      .payment-method:hover {
        border-color: #60a5fa;
      }
      .payment-method.active {
        border-color: #60a5fa;
        background: rgba(59,130,246,0.1);
      }
      .payment-icon {
        font-size: 2rem;
      }
      .payment-info {
        flex: 1;
      }
      .payment-name {
        font-size: 1.1rem;
        font-weight: bold;
        color: white;
        margin-bottom: 0.25rem;
      }
      .payment-description {
        color: #cbd5e1;
        font-size: 0.9rem;
      }
      .radio-indicator {
        font-size: 1.5rem;
      }
      .input-group {
        margin-bottom: 1rem;
      }
      .input-label {
        display: block;
        color: #cbd5e1;
        font-size: 0.9rem;
        font-weight: 500;
        margin-bottom: 0.5rem;
      }
      .input-field {
        width: 100%;
        background: rgba(15,23,42,0.8);
        border: 1px solid #475569;
        border-radius: 0.5rem;
        padding: 0.75rem;
        color: white;
        font-size: 1rem;
        transition: all 0.3s ease;
        outline: none;
      }
      .input-field:focus {
        border-color: #60a5fa;
        box-shadow: 0 0 0 2px rgba(96,165,250,0.2);
      }
      .card-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }
      .pay-button {
        width: 100%;
        background: linear-gradient(135deg, #10b981, #059669);
        border: none;
        border-radius: 2rem;
        padding: 1rem 2rem;
        color: white;
        font-size: 1.125rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
      }
      .pay-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(16,185,129,0.4);
      }
      .pay-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      .processing-overlay {
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.8);
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 1rem;
      }
      .spinner {
        width: 50px;
        height: 50px;
        border: 4px solid #334155;
        border-top: 4px solid #10b981;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        0% {transform: rotate(0deg);}
        100% {transform: rotate(360deg);}
      }
      .bill-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid #334155;
      }
      .bill-row-total {
        border-bottom: 2px solid #60a5fa;
        font-size: 1.25rem;
        font-weight: bold;
        color: #60a5fa;
      }
      @media (max-width: 768px) {
        .main-content {
          padding: 1rem;
        }
        .card-row {
          grid-template-columns: 1fr;
        }
        .payment-method {
          flex-direction: column;
          text-align: center;
        }
      }
      `}</style>

      <div className="container">
        <header className="header">
          <button className="back-button" onClick={() => setCurrentPage("cart")}>
            ←
          </button>
          <h1 className="header-title">Payment</h1>
          <div style={{ width: "40px" }}></div>
        </header>

        <div className="main-content">
          {/* Order Summary */}
          <div className="section">
            <h2 className="section-title">📋 Order Summary</h2>
            <div className="bill-row">
              <span>Items ({orderData.itemCount})</span>
              <span>₹{orderData.subtotal}/-</span>
            </div>
            <div className="bill-row">
              <span>GST (5%)</span>
              <span>₹{orderData.tax}/-</span>
            </div>

            <div className="bill-row bill-row-total">
              <span>Total Amount</span>
              <span>₹{orderData.total}/-</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="section">
            <h2 className="section-title">💳 Select Payment Method</h2>
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`payment-method ${selectedPaymentMethod === method.id ? "active" : ""}`}
                onClick={() => setSelectedPaymentMethod(method.id)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedPaymentMethod(method.id);
                  }
                }}
                aria-pressed={selectedPaymentMethod === method.id}
                role="radio"
              >
                <span className="payment-icon">{method.icon}</span>
                <div className="payment-info">
                  <div className="payment-name">{method.name}</div>
                  <div className="payment-description">{method.description}</div>
                </div>
                <div
                  className="radio-indicator"
                  style={{ color: selectedPaymentMethod === method.id ? "#60a5fa" : "#6b7280" }}
                >
                  {selectedPaymentMethod === method.id ? "●" : "○"}
                </div>
              </div>
            ))}
          </div>

          {/* Payment Details */}
          {selectedPaymentMethod !== "cod" && (
            <div className="section">
              <h2 className="section-title">
                {selectedPaymentMethod === "upi" ? "📱 UPI Details" : "💳 Card Details"}
              </h2>
              {selectedPaymentMethod === "upi" && (
                <div className="input-group">
                  <label className="input-label" htmlFor="upiId">
                    UPI ID *
                  </label>
                  <input
                    id="upiId"
                    type="text"
                    name="upiId"
                    value={paymentDetails.upiId}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="yourname@upi"
                    required
                  />
                </div>
              )}

              {selectedPaymentMethod === "card" && (
                <>
                  <div className="input-group">
                    <label className="input-label" htmlFor="cardName">
                      Cardholder Name *
                    </label>
                    <input
                      id="cardName"
                      type="text"
                      name="cardName"
                      value={paymentDetails.cardName}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Enter cardholder name"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="cardNumber">
                      Card Number *
                    </label>
                    <input
                      id="cardNumber"
                      type="text"
                      name="cardNumber"
                      value={paymentDetails.cardNumber}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      required
                    />
                  </div>
                  <div className="card-row">
                    <div className="input-group">
                      <label className="input-label" htmlFor="cardExpiry">
                        Expiry Date *
                      </label>
                      <input
                        id="cardExpiry"
                        type="text"
                        name="cardExpiry"
                        value={paymentDetails.cardExpiry}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="cardCvv">
                        CVV *
                      </label>
                      <input
                        id="cardCvv"
                        type="text"
                        name="cardCvv"
                        value={paymentDetails.cardCvv}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="123"
                        maxLength="3"
                        required
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Pay Button */}
          <button className="pay-button" onClick={handlePayment} disabled={isProcessing}>
            {selectedPaymentMethod === "cod" ? "Place Order" : `Pay ₹${orderData.total}/-`}
            {selectedPaymentMethod !== "cod" && <span>💳</span>}
          </button>
        </div>

        {/* Processing Overlay */}
        {isProcessing && (
          <div className="processing-overlay" role="alert" aria-live="assertive">
            <div className="spinner"></div>
            <div style={{ color: "white", fontSize: "1.25rem", fontWeight: "bold" }}>
              {selectedPaymentMethod === "cod" ? "Placing your order..." : "Processing payment..."}
            </div>
            <div style={{ color: "#cbd5e1", textAlign: "center" }}>
              Please wait while we {selectedPaymentMethod === "cod" ? "confirm your order" : "process your payment"}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

// Order Confirmation Page Component
const OrderConfirmationPage = ({ setCurrentPage, orderData }) => {
  const generateBillNumber = () => {
    return `DSCE${Date.now().toString().slice(-6)}`;
  };

  const getCurrentDateTime = () => {
    return new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <>
      <style>{`
      .container {
        min-height: 100vh;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        font-family: system-ui, -apple-system, sans-serif;
        color: white;
      }
      .header {
        background: linear-gradient(135deg, #10b981, #059669);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .header-title {
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        margin: 0;
      }
      .back-button {
        background: rgba(255,255,255,0.2);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: white;
        font-size: 1.25rem;
        transition: all 0.3s ease;
      }
      .back-button:hover {
        background: rgba(255,255,255,0.3);
      }
      .main-content {
        padding: 2rem;
        max-width: 600px;
        margin: 0 auto;
      }
      .success-card {
        background: linear-gradient(135deg, #10b981, #059669);
        border-radius: 1rem;
        padding: 3rem 2rem;
        text-align: center;
        margin-bottom: 2rem;
        box-shadow: 0 8px 25px rgba(16,185,129,0.3);
      }
      .success-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
      }
      .success-title {
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 0.5rem;
      }
      .success-subtitle {
        color: #d1fae5;
        font-size: 1.1rem;
        margin-bottom: 1rem;
      }
      .order-number {
        background: rgba(255,255,255,0.2);
        border-radius: 2rem;
        padding: 0.75rem 1.5rem;
        font-size: 1.25rem;
        font-weight: bold;
        display: inline-block;
      }
      .details-card {
        background: rgba(30,41,59,0.8);
        backdrop-filter: blur(12px);
        border-radius: 1rem;
        padding: 2rem;
        border: 1px solid #475569;
        margin-bottom: 2rem;
      }
      .details-title {
        font-size: 1.25rem;
        font-weight: bold;
        color: #60a5fa;
        margin-bottom: 1rem;
      }
      .detail-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid #334155;
      }
      .action-buttons {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }
      .button {
        padding: 1rem 2rem;
        border-radius: 2rem;
        border: none;
        font-size: 1rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .primary-button {
        background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        color: white;
      }
      .primary-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(59,130,246,0.4);
      }
      .secondary-button {
        background: rgba(107,114,128,0.8);
        color: white;
      }
      .secondary-button:hover {
        background: rgba(75,85,99,0.9);
      }
      @media (max-width: 768px) {
        .main-content {
          padding: 1rem;
        }
        .action-buttons {
          grid-template-columns: 1fr;
        }
        .success-card {
          padding: 2rem 1rem;
        }
        .success-title {
          font-size: 1.5rem;
        }
      }
      `}</style>

      <div className="container">
        <header className="header">
          <button className="back-button" onClick={() => setCurrentPage("menu")}>
            ←
          </button>
          <h1 className="header-title">Order Confirmed</h1>
          <div style={{ width: "40px" }}></div>
        </header>

        <div className="main-content">
          <div className="success-card" role="alert" aria-live="polite">
            <div className="success-icon">🎉</div>
            <div className="success-title">Order Placed Successfully!</div>
            <div className="success-subtitle">
              Thank you for your order. We're preparing your refreshing drinks!
            </div>
            <div className="order-number">Order #{generateBillNumber()}</div>
          </div>

          <div className="details-card">
            <div className="details-title">📋 Order Details</div>
            <div className="detail-row">
              <span>Order Date & Time:</span>
              <span>{getCurrentDateTime()}</span>
            </div>
            <div className="detail-row">
              <span>Items:</span>
              <span>{orderData.itemCount} items</span>
            </div>
            <div className="detail-row">
              <span>Total Amount:</span>
              <span style={{ color: "#10b981", fontWeight: "bold" }}>₹{orderData.total}/-</span>
            </div>
            <div className="detail-row">
              <span>Payment Status:</span>
              <span style={{ color: "#10b981", fontWeight: "bold" }}>✅ Confirmed</span>
            </div>

          </div>



          <div className="action-buttons">
            <button className="button secondary-button" onClick={() => setCurrentPage("menu")}>
              Order More
            </button>
            <button className="button primary-button" onClick={() => alert("Order tracking feature coming soon!")}>
              Track Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FoodJuiceCartApp;
