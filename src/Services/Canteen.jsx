"use client"
import { createContext, useContext, useState } from "react"

// Cart Context
const CartContext = createContext()

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (item) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((cartItem) => cartItem.id === item.id)
            if (existingItem) {
                return prevItems.map((cartItem) =>
                    cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
                )
            } else {
                return [...prevItems, { ...item, quantity: 1 }]
            }
        })
    }

    const removeFromCart = (id) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
    }

    const updateQuantity = (id, change) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) => {
                    if (item.id === id) {
                        const newQuantity = Math.max(0, item.quantity + change)
                        return newQuantity === 0 ? null : { ...item, quantity: newQuantity }
                    }
                    return item
                })
                .filter(Boolean),
        )
    }

    const clearCart = () => {
        setCartItems([])
    }

    const getCartCount = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0)
    }

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    }

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartCount,
                getCartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

// Food Page Component
const FoodPage = ({ setCurrentPage }) => {
    const [selectedCategory, setSelectedCategory] = useState("south-indian")
    const [showAlert, setShowAlert] = useState(false)
    const [alertMessage, setAlertMessage] = useState("")
    const { addToCart, getCartCount } = useCart()
    const cartCount = getCartCount()

    // Food categories
    const categories = [
        { id: "south-indian", name: "South Indian Meals", icon: "🥘" },
        { id: "north-indian", name: "North Indian Meals", icon: "🍛" },
        { id: "chinese", name: "Chinese Food", icon: "🥢" },
        { id: "snacks", name: "Snacks and Chats", icon: "🍟" },
        { id: "beverages", name: "Drinks and Beverages", icon: "🥤" },
    ]

    // Food items for each category
    const foodItems = {
        "south-indian": [
            {
                id: 1,
                name: "Traditional Thali",
                description: "Rice + Sambar + Rasam + 2 Vegetables + Curd + Pickle + Papad",
                price: 150,
                category: "South Indian Meals",
                image: "https://img.freepik.com/free-photo/delicious-food-table_23-2150857814.jpg",
            },
            {
                id: 2,
                name: "Masala Dosa Combo",
                description: "Masala Dosa + Coconut Chutney + Sambar + Filter Coffee",
                price: 120,
                category: "South Indian Meals",
                image: "https://foodnextdoor.in/wp-content/uploads/2023/05/menu-1156834706-1657376584_1.jpg",
            },
            {
                id: 3,
                name: "Idli Vada Combo",
                description: "4 Idli + 2 Vada + Coconut Chutney + Sambar + Coffee",
                price: 100,
                category: "South Indian Meals",
                image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/idli_vada.webp",
            },
            {
                id: 4,
                name: "Rava Upma Special",
                description: "Rava Upma + Coconut Chutney + Pickle + Tea",
                price: 80,
                category: "South Indian Meals",
                image: "https://i.pinimg.com/736x/2e/8c/f1/2e8cf1e2a511c561ff5ee8ff5006de88.jpg",
            },
            {
                id: 5,
                name: "Curd Rice Meal",
                description: "Curd Rice + Pickle + Papad + Rasam + Sweet",
                price: 90,
                category: "South Indian Meals",
                image: "https://thumbs.dreamstime.com/b/healthy-delicious-curd-rice-indian-cuisine-homemade-tasty-served-clay-bowl-106619892.jpg",
            },
            {
                id: 6,
                name: "Bisi Bele Bath",
                description: "Bisi Bele Bath + Raita + Pickle + Papad + Buttermilk",
                price: 110,
                category: "South Indian Meals",
                image: "https://www.palatesdesire.com/wp-content/uploads/2022/07/bisi-bele-bath-recipe@palates-desire-2.jpg",
            },
        ],
        "north-indian": [
            {
                id: 7,
                name: "Paneer Butter Masala Combo",
                description: "Paneer Butter Masala + 3 Roti + Rice + Dal + Salad",
                price: 180,
                category: "North Indian Meals",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXD8eJW0szh3MyJrcbiHSjo4HwfcqlfoTC5hc5iP_h3M3i40nVvGFl2Ln_oc_ZP1Fg32Q&usqp=CAU",
            },
            {
                id: 8,
                name: "Dal Makhani Thali",
                description: "Dal Makhani + 4 Roti + Rice + Pickle + Raita + Sweet",
                price: 160,
                category: "North Indian Meals",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsn3z6tPzxqboWFYOMq-wpiyLNhxvJ51zaY4-zurQuGAv6IntnZ8FDvxZfi1oXWfaV-i4&usqp=CAU",
            },
            {
                id: 9,
                name: "Chole Bhature",
                description: "2 Bhature + Chole + Pickle + Onion + Lassi",
                price: 140,
                category: "North Indian Meals",
                image: "https://static.toiimg.com/thumb/53314156.cms?imgsize=1762111&width=800&height=800",
            },
            {
                id: 10,
                name: "Rajma Rice Combo",
                description: "Rajma + Rice + 2 Roti + Pickle + Papad + Buttermilk",
                price: 130,
                category: "North Indian Meals",
                image: "https://mypeppermintkitchen.wordpress.com/wp-content/uploads/2020/12/rajma-chawal-cover.jpg?w=1568",
            },
            {
                id: 11,
                name: "Aloo Gobi Meal",
                description: "Aloo Gobi + 3 Roti + Rice + Dal + Raita + Pickle",
                price: 150,
                category: "North Indian Meals",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYz94GwMzCAmpw0J6Y1n_eFoTaDnO98I9oFA&s",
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
                category: "Drinks and Beverages",
                image: "https://singhbakers.com/wp-content/uploads/2024/09/Add-a-little-bit-of-body-text-14.png",
            },
            {
                id: 23,
                name: "Mango Lassi",
                description: "Fresh Mango Pulp + Yogurt + Sugar + Cardamom + Ice",
                price: 60,
                category: "Drinks and Beverages",
                image:"https://www.cubesnjuliennes.com/wp-content/uploads/2019/05/Healthy-Mango-Lassi-Recipe.jpg",
            },
            {
                id: 24,
                name: "Filter Coffee",
                description: "South Indian Filter Coffee + Milk + Sugar",
                price: 30,
                category: "Drinks and Beverages",
                image: "https://www.vegrecipesofindia.com/wp-content/uploads/2016/09/filter-coffee-recipe-south-indian.jpg",
            },
            {
                id: 25,
                name: "Masala Chai",
                description: "Indian Spiced Tea + Milk + Ginger + Cardamom",
                price: 25,
                category: "Drinks and Beverages",
                image: "https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL2NoYWkuanBnIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjo4Mjh9fX0=",
            },
            {
                id: 26,
                name: "Fresh Fruit Juice",
                description: "Seasonal Fresh Fruit Juice (Orange/Apple/Pomegranate)",
                price: 50,
                category: "Drinks and Beverages",
                image: "https://thumbs.dreamstime.com/b/fresh-fruit-juices-vibrant-glasses-sunny-garden-setting-sunlight-illuminates-four-colorful-juice-accompanied-orange-372665571.jpg",
            },
        ],
    }

    const handleAddToCart = (item) => {
        addToCart(item)
        setAlertMessage(`${item.name} added to cart!`)
        setShowAlert(true)
        setTimeout(() => {
            setShowAlert(false)
        }, 2000)
    }

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "white",
        },
        header: {
            background: "linear-gradient(135deg, #3b82f6, #10b981)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            position: "sticky",
            top: 0,
            zIndex: 50,
        },
        headerTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
        },
        cartContainer: {
            position: "relative",
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s ease",
        },
        cartIcon: {
            fontSize: "1.25rem",
            color: "white",
        },
        cartBadge: {
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "#ef4444",
            color: "white",
            borderRadius: "50%",
            width: "20px",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.75rem",
            fontWeight: "bold",
        },
        mainContent: {
            display: "flex",
            minHeight: "calc(100vh - 80px)",
        },
        sidebar: {
            width: "280px",
            background: "rgba(15, 23, 42, 0.95)",
            backdropFilter: "blur(12px)",
            borderRight: "1px solid #475569",
            padding: "1rem 0",
            overflowY: "auto",
        },
        categoryItem: {
            padding: "1rem 1.5rem",
            cursor: "pointer",
            transition: "all 0.3s ease",
            borderLeft: "4px solid transparent",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
        },
        categoryItemActive: {
            background: "linear-gradient(90deg, rgba(59, 130, 246, 0.2), rgba(16, 185, 129, 0.2))",
            borderLeftColor: "#60a5fa",
            color: "#60a5fa",
        },
        categoryIcon: {
            fontSize: "1.25rem",
        },
        categoryName: {
            fontSize: "0.95rem",
            fontWeight: 500,
        },
        contentArea: {
            flex: 1,
            padding: "2rem",
            overflowY: "auto",
        },
        itemsGrid: {
            display: "grid",
            gap: "1.5rem",
        },
        foodItem: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            padding: "1.5rem",
            border: "1px solid #475569",
            display: "flex",
            gap: "1.5rem",
            transition: "all 0.3s ease",
        },
        foodImage: {
            width: "120px",
            height: "120px",
            borderRadius: "0.75rem",
            objectFit: "cover",
            flexShrink: 0,
        },
        foodDetails: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
        },
        foodName: {
            fontSize: "1.25rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
            marginBottom: "0.5rem",
        },
        foodDescription: {
            color: "#cbd5e1",
            fontSize: "0.95rem",
            lineHeight: 1.5,
            marginBottom: "1rem",
        },
        foodFooter: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
        },
        foodPrice: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#60a5fa",
        },
        addButton: {
            background: "linear-gradient(135deg, #ef4444, #dc2626)",
            border: "none",
            borderRadius: "2rem",
            padding: "0.75rem 1.5rem",
            color: "white",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
        },
        alert: {
            position: "fixed",
            top: "100px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "linear-gradient(135deg, #10b981, #059669)",
            color: "white",
            padding: "1rem 2rem",
            borderRadius: "2rem",
            boxShadow: "0 8px 25px rgba(16, 185, 129, 0.4)",
            zIndex: 100,
            fontSize: "1rem",
            fontWeight: "bold",
            opacity: showAlert ? 1 : 0,
            visibility: showAlert ? "visible" : "hidden",
            transition: "all 0.3s ease",
        },
    }

    return (
        <div style={styles.container}>
            {/* Alert */}
            <div style={styles.alert}>{alertMessage}</div>

            {/* Header */}
            <header style={styles.header}>
                <button
                    style={{
                        background: "rgba(255, 255, 255, 0.2)",
                        border: "none",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "white",
                        fontSize: "1.25rem",
                        transition: "all 0.3s ease",
                    }}
                    onClick={() => alert("Welcome to DSCE Food Court!")}
                >
                    🏠
                </button>
                <h1 style={styles.headerTitle}>DSCE Canteen Menu</h1>
                <div style={{ ...styles.cartContainer }} onClick={() => setCurrentPage("cart")}>
                    <span style={styles.cartIcon}>🛒</span>
                    {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
                </div>
            </header>

            {/* Main Content */}
            <div style={styles.mainContent}>
                {/* Sidebar */}
                <div style={styles.sidebar}>
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            style={{
                                ...styles.categoryItem,
                                ...(selectedCategory === category.id ? styles.categoryItemActive : {}),
                            }}
                            onClick={() => setSelectedCategory(category.id)}
                        >
                            <span style={styles.categoryIcon}>{category.icon}</span>
                            <span style={styles.categoryName}>{category.name}</span>
                        </div>
                    ))}
                </div>

                {/* Content Area */}
                <div style={styles.contentArea}>
                    <div style={styles.itemsGrid}>
                        {foodItems[selectedCategory]?.map((item) => (
                            <div key={item.id} style={styles.foodItem}>
                                <img src={item.image || "/placeholder.svg"} alt={item.name} style={styles.foodImage} />
                                <div style={styles.foodDetails}>
                                    <div>
                                        <h3 style={styles.foodName}>{item.name}</h3>
                                        <p style={styles.foodDescription}>{item.description}</p>
                                    </div>
                                    <div style={styles.foodFooter}>
                                        <span style={styles.foodPrice}>₹{item.price}/-</span>
                                        <button style={styles.addButton} onClick={() => handleAddToCart(item)}>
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
    )
}

// Cart Page Component
const CartPage = ({ setCurrentPage }) => {
    const { cartItems, removeFromCart, updateQuantity } = useCart()
    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        studentId: "",
        phone: "",
        email: "",
    })
    const [showBill, setShowBill] = useState(false)
    const [orderPlaced, setOrderPlaced] = useState(false)

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = Math.round(subtotal * 0.05) // 5% tax
    const deliveryCharge = 20 // Fixed ₹20 delivery charge
    const total = subtotal + tax + deliveryCharge

    const handleQuantityChange = (id, change) => {
        updateQuantity(id, change)
    }

    const handleRemoveItem = (id) => {
        removeFromCart(id)
    }

    const handleInputChange = (e) => {
        setCustomerInfo({
            ...customerInfo,
            [e.target.name]: e.target.value,
        })
    }

    const handleProceedToPay = () => {
        if (!customerInfo.name || !customerInfo.studentId || !customerInfo.phone) {
            alert("Please fill in all required fields!")
            return
        }

        const orderData = {
            subtotal,
            tax,
            deliveryCharge,
            total,
            itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
            customerInfo,
            items: cartItems,
        }

        setCurrentPage("payment", orderData)
    }

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "white",
        },
        header: {
            background: "linear-gradient(135deg, #3b82f6, #10b981)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            position: "sticky",
            top: 0,
            zIndex: 50,
        },
        headerTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
        },
        cartCount: {
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            fontWeight: "bold",
        },
        mainContent: {
            padding: "2rem",
            maxWidth: "1200px",
            margin: "0 auto",
        },
        cartSection: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            padding: "2rem",
            border: "1px solid #475569",
            marginBottom: "2rem",
        },
        sectionTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#60a5fa",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
        },
        emptyCart: {
            textAlign: "center",
            padding: "3rem",
            color: "#94a3b8",
        },
        emptyCartIcon: {
            fontSize: "4rem",
            marginBottom: "1rem",
        },
        emptyCartText: {
            fontSize: "1.25rem",
            marginBottom: "1rem",
        },
        customerForm: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
        },
        inputGroup: {
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
        },
        inputLabel: {
            color: "#cbd5e1",
            fontSize: "0.9rem",
            fontWeight: 500,
        },
        inputField: {
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid #475569",
            borderRadius: "0.5rem",
            padding: "0.75rem",
            color: "white",
            fontSize: "1rem",
            transition: "all 0.3s ease",
            outline: "none",
        },
        billSummary: {
            background: "rgba(15, 23, 42, 0.9)",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            border: "1px solid #334155",
        },
        billRow: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.5rem 0",
            borderBottom: "1px solid #334155",
        },
        billRowTotal: {
            borderBottom: "2px solid #60a5fa",
            fontSize: "1.25rem",
            fontWeight: "bold",
            color: "#60a5fa",
        },
        proceedButton: {
            background: "linear-gradient(135deg, #10b981, #059669)",
            border: "none",
            borderRadius: "2rem",
            padding: "1rem 2rem",
            color: "white",
            fontSize: "1.125rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease",
            width: "100%",
            marginTop: "1rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
        },
    }

    if (cartItems.length === 0) {
        return (
            <div style={styles.container}>
                <header style={styles.header}>
                    <button
                        style={{
                            background: "rgba(255, 255, 255, 0.2)",
                            border: "none",
                            borderRadius: "50%",
                            width: "40px",
                            height: "40px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            color: "white",
                            fontSize: "1.25rem",
                            transition: "all 0.3s ease",
                        }}
                        onClick={() => setCurrentPage("food")}
                    >
                        ←
                    </button>
                    <h1 style={styles.headerTitle}>Your Cart</h1>
                    <div style={styles.cartCount}>0</div>
                </header>
                <div style={styles.mainContent}>
                    <div style={styles.cartSection}>
                        <div style={styles.emptyCart}>
                            <div style={styles.emptyCartIcon}>🛒</div>
                            <div style={styles.emptyCartText}>Your cart is empty</div>
                            <p>Add some delicious items from our menu!</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <button
                    style={{
                        background: "rgba(255, 255, 255, 0.2)",
                        border: "none",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "white",
                        fontSize: "1.25rem",
                        transition: "all 0.3s ease",
                    }}
                    onClick={() => setCurrentPage("food")}
                >
                    ←
                </button>
                <h1 style={styles.headerTitle}>Your Cart</h1>
                <div style={styles.cartCount}>{cartItems.length}</div>
            </header>
            <div style={styles.mainContent}>
                <div style={styles.cartSection}>
                    <h2 style={styles.sectionTitle}>🍽️ Order Items ({cartItems.length})</h2>
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                background: "rgba(15, 23, 42, 0.8)",
                                borderRadius: "0.75rem",
                                padding: "1.5rem",
                                marginBottom: "1rem",
                                border: "1px solid #334155",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontSize: "1.25rem",
                                        fontWeight: "bold",
                                        color: "white",
                                        marginBottom: "0.5rem",
                                    }}
                                >
                                    {item.name}
                                </div>
                                <div
                                    style={{
                                        color: "#cbd5e1",
                                        fontSize: "0.9rem",
                                        marginBottom: "0.5rem",
                                    }}
                                >
                                    {item.description}
                                </div>
                                <div
                                    style={{
                                        color: "#60a5fa",
                                        fontSize: "0.8rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {item.category}
                                </div>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "1rem",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        background: "rgba(59, 130, 246, 0.2)",
                                        borderRadius: "2rem",
                                        padding: "0.5rem",
                                    }}
                                >
                                    <button
                                        style={{
                                            background: "#3b82f6",
                                            border: "none",
                                            borderRadius: "50%",
                                            width: "30px",
                                            height: "30px",
                                            color: "white",
                                            cursor: "pointer",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "1rem",
                                            fontWeight: "bold",
                                        }}
                                        onClick={() => handleQuantityChange(item.id, -1)}
                                    >
                                        −
                                    </button>
                                    <span
                                        style={{
                                            minWidth: "30px",
                                            textAlign: "center",
                                            fontWeight: "bold",
                                            color: "white",
                                        }}
                                    >
                                        {item.quantity}
                                    </span>
                                    <button
                                        style={{
                                            background: "#3b82f6",
                                            border: "none",
                                            borderRadius: "50%",
                                            width: "30px",
                                            height: "30px",
                                            color: "white",
                                            cursor: "pointer",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "1rem",
                                            fontWeight: "bold",
                                        }}
                                        onClick={() => handleQuantityChange(item.id, 1)}
                                    >
                                        +
                                    </button>
                                </div>
                                <div
                                    style={{
                                        fontSize: "1.25rem",
                                        fontWeight: "bold",
                                        color: "#10b981",
                                        minWidth: "80px",
                                        textAlign: "right",
                                    }}
                                >
                                    ₹{item.price * item.quantity}/-
                                </div>
                                <button
                                    style={{
                                        background: "#ef4444",
                                        border: "none",
                                        borderRadius: "0.5rem",
                                        padding: "0.5rem 1rem",
                                        color: "white",
                                        cursor: "pointer",
                                        fontSize: "0.9rem",
                                        transition: "all 0.3s ease",
                                    }}
                                    onClick={() => handleRemoveItem(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Customer Information */}
                <div style={styles.cartSection}>
                    <h2 style={styles.sectionTitle}>👤 Customer Information</h2>
                    <div style={styles.customerForm}>
                        <div style={styles.inputGroup}>
                            <label style={styles.inputLabel}>Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={customerInfo.name}
                                onChange={handleInputChange}
                                style={styles.inputField}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.inputLabel}>Student ID *</label>
                            <input
                                type="text"
                                name="studentId"
                                value={customerInfo.studentId}
                                onChange={handleInputChange}
                                style={styles.inputField}
                                placeholder="Enter your student ID"
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.inputLabel}>Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={customerInfo.phone}
                                onChange={handleInputChange}
                                style={styles.inputField}
                                placeholder="Enter your phone number"
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.inputLabel}>Email (Optional)</label>
                            <input
                                type="email"
                                name="email"
                                value={customerInfo.email}
                                onChange={handleInputChange}
                                style={styles.inputField}
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>
                </div>

                {/* Bill Summary */}
                <div style={styles.cartSection}>
                    <h2 style={styles.sectionTitle}>💰 Bill Summary</h2>
                    <div style={styles.billSummary}>
                        <div style={styles.billRow}>
                            <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                            <span>₹{subtotal}/-</span>
                        </div>
                        <div style={styles.billRow}>
                            <span>GST (5%)</span>
                            <span>₹{tax}/-</span>
                        </div>

                        <div style={{ ...styles.billRow, ...styles.billRowTotal }}>
                            <span>Total Amount</span>
                            <span>₹{total}/-</span>
                        </div>
                    </div>
                    <button style={styles.proceedButton} onClick={handleProceedToPay}>
                        Proceed to Pay - ₹{total}/-
                    </button>
                </div>
            </div>
        </div>
    )
}

// Payment Page Component
const PaymentPage = ({ setCurrentPage, orderData }) => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("upi")
    const [paymentDetails, setPaymentDetails] = useState({
        upiId: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvv: "",
        cardName: "",
    })
    const [isProcessing, setIsProcessing] = useState(false)

    const paymentMethods = [
        { id: "upi", name: "UPI Payment", icon: "📱", description: "Pay using UPI ID" },
        { id: "card", name: "Credit/Debit Card", icon: "💳", description: "Pay using your card" },
        { id: "cod", name: "Cash on Delivery", icon: "💵", description: "Pay when you receive" },
    ]

    const handleInputChange = (e) => {
        setPaymentDetails({
            ...paymentDetails,
            [e.target.name]: e.target.value,
        })
    }

    const handlePayment = () => {
        if (selectedPaymentMethod === "upi" && !paymentDetails.upiId) {
            alert("Please enter your UPI ID")
            return
        }
        if (selectedPaymentMethod === "card") {
            if (
                !paymentDetails.cardNumber ||
                !paymentDetails.cardExpiry ||
                !paymentDetails.cardCvv ||
                !paymentDetails.cardName
            ) {
                alert("Please fill in all card details")
                return
            }
        }

        setIsProcessing(true)

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false)
            setCurrentPage("confirmation")
        }, 3000)
    }

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "white",
        },
        header: {
            background: "linear-gradient(135deg, #3b82f6, #10b981)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            position: "sticky",
            top: 0,
            zIndex: 50,
        },
        headerTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
        },
        backButton: {
            background: "rgba(255, 255, 255, 0.2)",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "white",
            fontSize: "1.25rem",
            transition: "all 0.3s ease",
        },
        mainContent: {
            padding: "2rem",
            maxWidth: "800px",
            margin: "0 auto",
        },
        section: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            padding: "2rem",
            border: "1px solid #475569",
            marginBottom: "2rem",
        },
        sectionTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#60a5fa",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
        },
        paymentMethod: {
            background: "rgba(15, 23, 42, 0.8)",
            border: "2px solid #334155",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            marginBottom: "1rem",
            cursor: "pointer",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
        },
        paymentMethodActive: {
            borderColor: "#60a5fa",
            background: "rgba(59, 130, 246, 0.1)",
        },
        paymentIcon: {
            fontSize: "2rem",
        },
        paymentInfo: {
            flex: 1,
        },
        paymentName: {
            fontSize: "1.1rem",
            fontWeight: "bold",
            color: "white",
            marginBottom: "0.25rem",
        },
        paymentDescription: {
            color: "#cbd5e1",
            fontSize: "0.9rem",
        },
        inputGroup: {
            marginBottom: "1rem",
        },
        inputLabel: {
            display: "block",
            color: "#cbd5e1",
            fontSize: "0.9rem",
            fontWeight: 500,
            marginBottom: "0.5rem",
        },
        inputField: {
            width: "100%",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid #475569",
            borderRadius: "0.5rem",
            padding: "0.75rem",
            color: "white",
            fontSize: "1rem",
            transition: "all 0.3s ease",
            outline: "none",
        },
        payButton: {
            width: "100%",
            background: "linear-gradient(135deg, #10b981, #059669)",
            border: "none",
            borderRadius: "2rem",
            padding: "1rem 2rem",
            color: "white",
            fontSize: "1.125rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
        },
        processingOverlay: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "1rem",
        },
        spinner: {
            width: "50px",
            height: "50px",
            border: "4px solid #334155",
            borderTop: "4px solid #10b981",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
        },
    }

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <button style={styles.backButton} onClick={() => setCurrentPage("cart")}>
                    ←
                </button>
                <h1 style={styles.headerTitle}>Payment</h1>
                <div style={{ width: "40px" }}></div>
            </header>

            <div style={styles.mainContent}>
                {/* Order Summary */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>📋 Order Summary</h2>
                    <div style={{ marginBottom: "1rem" }}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "0.5rem 0",
                                borderBottom: "1px solid #334155",
                            }}
                        >
                            <span>Items ({orderData.itemCount})</span>
                            <span>₹{orderData.subtotal}/-</span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "0.5rem 0",
                                borderBottom: "1px solid #334155",
                            }}
                        >
                            <span>GST (5%)</span>
                            <span>₹{orderData.tax}/-</span>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "1rem 0",
                                fontSize: "1.25rem",
                                fontWeight: "bold",
                                color: "#60a5fa",
                                borderBottom: "2px solid #60a5fa",
                            }}
                        >
                            <span>Total Amount</span>
                            <span>₹{orderData.total}/-</span>
                        </div>
                    </div>
                </div>

                {/* Payment Methods */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>💳 Select Payment Method</h2>
                    {paymentMethods.map((method) => (
                        <div
                            key={method.id}
                            style={{
                                ...styles.paymentMethod,
                                ...(selectedPaymentMethod === method.id ? styles.paymentMethodActive : {}),
                            }}
                            onClick={() => setSelectedPaymentMethod(method.id)}
                        >
                            <span style={styles.paymentIcon}>{method.icon}</span>
                            <div style={styles.paymentInfo}>
                                <div style={styles.paymentName}>{method.name}</div>
                                <div style={styles.paymentDescription}>{method.description}</div>
                            </div>
                            <div style={{ color: selectedPaymentMethod === method.id ? "#60a5fa" : "#6b7280", fontSize: "1.5rem" }}>
                                {selectedPaymentMethod === method.id ? "●" : "○"}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Payment Details */}
                {selectedPaymentMethod !== "cod" && (
                    <div style={styles.section}>
                        <h2 style={styles.sectionTitle}>
                            {selectedPaymentMethod === "upi" ? "📱 UPI Details" : "💳 Card Details"}
                        </h2>

                        {selectedPaymentMethod === "upi" && (
                            <div style={styles.inputGroup}>
                                <label style={styles.inputLabel}>UPI ID *</label>
                                <input
                                    type="text"
                                    name="upiId"
                                    value={paymentDetails.upiId}
                                    onChange={handleInputChange}
                                    style={styles.inputField}
                                    placeholder="yourname@upi"
                                    required
                                />
                            </div>
                        )}

                        {selectedPaymentMethod === "card" && (
                            <>
                                <div style={styles.inputGroup}>
                                    <label style={styles.inputLabel}>Cardholder Name *</label>
                                    <input
                                        type="text"
                                        name="cardName"
                                        value={paymentDetails.cardName}
                                        onChange={handleInputChange}
                                        style={styles.inputField}
                                        placeholder="Enter cardholder name"
                                        required
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.inputLabel}>Card Number *</label>
                                    <input
                                        type="text"
                                        name="cardNumber"
                                        value={paymentDetails.cardNumber}
                                        onChange={handleInputChange}
                                        style={styles.inputField}
                                        placeholder="1234 5678 9012 3456"
                                        maxLength="19"
                                        required
                                    />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.inputLabel}>Expiry Date *</label>
                                        <input
                                            type="text"
                                            name="cardExpiry"
                                            value={paymentDetails.cardExpiry}
                                            onChange={handleInputChange}
                                            style={styles.inputField}
                                            placeholder="MM/YY"
                                            maxLength="5"
                                            required
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.inputLabel}>CVV *</label>
                                        <input
                                            type="text"
                                            name="cardCvv"
                                            value={paymentDetails.cardCvv}
                                            onChange={handleInputChange}
                                            style={styles.inputField}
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
                <button style={styles.payButton} onClick={handlePayment} disabled={isProcessing}>
                    {selectedPaymentMethod === "cod" ? "Place Order" : `Pay ₹${orderData.total}/-`}
                    {selectedPaymentMethod !== "cod" && <span>💳</span>}
                </button>
            </div>

            {/* Processing Overlay */}
            {isProcessing && (
                <div style={styles.processingOverlay}>
                    <div style={styles.spinner}></div>
                    <div style={{ color: "white", fontSize: "1.25rem", fontWeight: "bold" }}>
                        {selectedPaymentMethod === "cod" ? "Placing your order..." : "Processing payment..."}
                    </div>
                    <div style={{ color: "#cbd5e1", textAlign: "center" }}>
                        Please wait while we {selectedPaymentMethod === "cod" ? "confirm your order" : "process your payment"}
                    </div>
                </div>
            )}

            <style>
                {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
            </style>
        </div>
    )
}

// Order Confirmation Page Component
const OrderConfirmationPage = ({ setCurrentPage, orderData }) => {
    const generateBillNumber = () => {
        return `DSCE${Date.now().toString().slice(-6)}`
    }

    const getCurrentDateTime = () => {
        return new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        })
    }

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "white",
        },
        header: {
            background: "linear-gradient(135deg, #10b981, #059669)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            position: "sticky",
            top: 0,
            zIndex: 50,
        },
        headerTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
        },
        mainContent: {
            padding: "2rem",
            maxWidth: "600px",
            margin: "0 auto",
        },
        successCard: {
            background: "linear-gradient(135deg, #10b981, #059669)",
            borderRadius: "1rem",
            padding: "3rem 2rem",
            textAlign: "center",
            marginBottom: "2rem",
            boxShadow: "0 8px 25px rgba(16, 185, 129, 0.3)",
        },
        successIcon: {
            fontSize: "4rem",
            marginBottom: "1rem",
        },
        successTitle: {
            fontSize: "2rem",
            fontWeight: "bold",
            marginBottom: "0.5rem",
        },
        successSubtitle: {
            color: "#d1fae5",
            fontSize: "1.1rem",
            marginBottom: "1rem",
        },
        orderNumber: {
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "2rem",
            padding: "0.75rem 1.5rem",
            fontSize: "1.25rem",
            fontWeight: "bold",
            display: "inline-block",
        },
        detailsCard: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            padding: "2rem",
            border: "1px solid #475569",
            marginBottom: "2rem",
        },
        detailsTitle: {
            fontSize: "1.25rem",
            fontWeight: "bold",
            color: "#60a5fa",
            marginBottom: "1rem",
        },
        detailRow: {
            display: "flex",
            justifyContent: "space-between",
            padding: "0.5rem 0",
            borderBottom: "1px solid #334155",
        },
        actionButtons: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
        },
        button: {
            padding: "1rem 2rem",
            borderRadius: "2rem",
            border: "none",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
        },
        primaryButton: {
            background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
            color: "white",
        },
        secondaryButton: {
            background: "rgba(107, 114, 128, 0.8)",
            color: "white",
        },
    }

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <button
                    style={{
                        background: "rgba(255, 255, 255, 0.2)",
                        border: "none",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "white",
                        fontSize: "1.25rem",
                        transition: "all 0.3s ease",
                    }}
                    onClick={() => setCurrentPage("food")}
                >
                    ←
                </button>
                <h1 style={styles.headerTitle}>Order Confirmed</h1>
                <div style={{ width: "40px" }}></div>
            </header>

            <div style={styles.mainContent}>
                {/* Success Message */}
                <div style={styles.successCard}>
                    <div style={styles.successIcon}>🎉</div>
                    <div style={styles.successTitle}>Order Placed Successfully!</div>
                    <div style={styles.successSubtitle}>Thank you for your order. We're preparing your delicious meal!</div>
                    <div style={styles.orderNumber}>Order #{generateBillNumber()}</div>
                </div>

                {/* Order Details */}
                <div style={styles.detailsCard}>
                    <div style={styles.detailsTitle}>📋 Order Details</div>
                    <div style={styles.detailRow}>
                        <span>Order Date & Time:</span>
                        <span>{getCurrentDateTime()}</span>
                    </div>
                    <div style={styles.detailRow}>
                        <span>Items:</span>
                        <span>{orderData.itemCount} items</span>
                    </div>
                    <div style={styles.detailRow}>
                        <span>Total Amount:</span>
                        <span style={{ color: "#10b981", fontWeight: "bold" }}>₹{orderData.total}/-</span>
                    </div>
                    <div style={styles.detailRow}>
                        <span>Payment Status:</span>
                        <span style={{ color: "#10b981", fontWeight: "bold" }}>✅ Confirmed</span>
                    </div>

                </div>

                {/* Customer Info */}


                {/* Action Buttons */}
                <div style={styles.actionButtons}>
                    <button style={{ ...styles.button, ...styles.secondaryButton }} onClick={() => setCurrentPage("food")}>
                        Order More
                    </button>
                    <button
                        style={{ ...styles.button, ...styles.primaryButton }}
                        onClick={() => alert("Order tracking feature coming soon!")}
                    >
                        Track Order
                    </button>
                </div>
            </div>
        </div>
    )
}

// Main App Component
const App = () => {
    const [currentPage, setCurrentPage] = useState("food")
    const [orderData, setOrderData] = useState(null)

    const handlePageChange = (page, data = null) => {
        setCurrentPage(page)
        if (data) {
            setOrderData(data)
        }
    }

    return (
        <CartProvider>
            <div>
                {currentPage === "food" && <FoodPage setCurrentPage={handlePageChange} />}
                {currentPage === "cart" && <CartPage setCurrentPage={handlePageChange} />}
                {currentPage === "payment" && <PaymentPage setCurrentPage={handlePageChange} orderData={orderData} />}
                {currentPage === "confirmation" && (
                    <OrderConfirmationPage setCurrentPage={handlePageChange} orderData={orderData} />
                )}
            </div>
        </CartProvider>
    )
}

export default App
