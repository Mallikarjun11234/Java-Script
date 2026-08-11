import { useState } from "react";

function ShoppingCart(){
    const [cartItems, setCartItems] = useState([
        {id:1, name:"laptop", price:999.99, quantity:1},
        {id:2, name:"Headphones", price:199.99, quantity:2},
        {id:3, name:"Mouse", price:29.99, quantity:1}
    ]);

    const [newProduct, setNewProduct] = useState({
        name:'',
        price:'',
        quantity:1
    });

    const [notification, setNotification] = useState('');

    const addProduct =(e) => {
        e.preventDefault();

        if(!newProduct.name.trim()){
            setNotification('Please enter a product name');
            setTimeout(() => setNewProduct('', 3000));
            return;
        }

        if(!newProduct.price || parseFloat(newProduct.price) <= 0){
            setNotification('Please enter a valid price');
            setTimeout(() => setNotification('', 3000));
            return;
        }

        const existingProduct = cartItems.find(item => item.name.toLowerCase()    === newProduct.name.toLowerCase()
        );

        if(existingProduct){
            updateQunatity(existingProduct.id, 1);
            setNotification('Added more ${newProduct.name} to cart');
        }else{
            const newItem = {
                id: Data.now(),
                name: newProduct.name,
                price: parseFloat(newProduct.price),
                quantity: parseInt(newProduct.quantity) || 1
            };

            setCartItems(...cartItems, newItem);
            setNotification('${newProduct.name} added to cart!');
        }

        setNewProduct({name: '', price:'', quantity:''});

        setTimeout(() => setNotification(''), 3000);
    };

    // 2. Update Quantity
    const updateQuantity = (id, change) => {
        setCartItems(prevItems => 
            prevItems.map(item => {
                if(item.id === id){
                    const newQuantity = item.quantity+change;
                    if(newQuantity < 1) return item;
                    return {...item, quantity:newQuantity+1};
                }
                return item;
            })
        );
    };

    // Remove product form cart
    const removeProduct = (id, productName) =>{
        if(window.confirm('Remove "${productName}" from cart?')){
            setCartItems(prevItems => prevItems.filter(item => item.id!==id));
            setNotification('${productName} removed from cart');
            setTimeout(() => setNotification('', 3000));
        }
    };

    // 4. Clear all items
    const clearCart = () =>{
        if(setCartItems.length === 0) return;

        if(window.confirm('Clear entire cart?')){
            setCartItems([]);
            setNotification('Cart cleared');
            setTimeout(() => setNotification(''), 3000);
        }
    }

    // Calculate total price
    const calculateTotal = () =>{
        return cartItems.reduce((total, item) => {
            total + (item.price * item.quantity);
        }, 0);
    }

    // Calculate total items
    const calculateTotalItems = () => {
        return cartItems.reduce((total, item) => { total+ item.quantity}, 0);
    };

    // Handle form input change
    const handleInputChange = (e) =>{
        const {name, value} = e.target;
        setNewProduct({
            ...newProduct,
            [name]: value
        });
    };

    // Format price to 2 decimal places
    const formatPrice = (price) => {
        // return `$${price.toFixed(2)}`;
        return price
    };

    return (
        <div className="shopping-cart">
            <h1>Shopping cart</h1>

            {/* Notification Banner */}
            {notification && ( 
                <div className="notification">
                    {notification}
                </div>
            )}

            {/* Add product form */}
            <div className="add-product-form">
                <h3>Add New Product</h3>
                <form onSubmit={addProduct}>
                    <input 
                        type="text" 
                        name='name'
                        value={newProduct.name}
                        onChange={handleInputChange}
                        placeholder="Product name"
                        required
                    />
                    <input 
                        type="text" 
                        name='price'
                        value={newProduct.price}
                        onChange={handleInputChange}
                        placeholder="Price"
                        step="0.01"
                        min="0.01"
                        required
                    />
                    <input 
                        type="text" 
                        name="quantity"
                        value={newProduct.quantity}
                        onChange={handleInputChange}
                        placeholder="Quantity"
                        min="1"
                    />
                    <button type="submit">Add to Cart</button>
                </form>
            </div>


            {/* Cart Summary */}
            <div className="cart-summary">
                <p>
                    <strong>{cartItems.length}</strong> items |
                    <strong>{calculateTotalItems()}</strong> units |
                </p>
                <p className="total-price">
                    Total: {formatPrice(calculateTotal())}
                </p>
            </div>

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <h2>Cart Empty</h2>
                    <p>Add some products to get started!</p>
                </div>
            ) : (
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="item-info">
                                <h3>{item.name}</h3>
                                <p className="item-price">
                                    {formatPrice(item.price)}
                                </p>
                            </div>

                            <div className="item-controls">
                                {/* Quantity controls */}
                                <div className="qunatity-controls">
                                    <button
                                        onClick={()=> updateQuantity(item.id, -1)}
                                        disabled={item.quantity<=1}
                                    > ➖
                                    </button>
                                    <span className="quantity">{item.quantity}</span>
                                    <button
                                        onClick={()=> updateQuantity(item.id, 1)}
                                    >
                                        ➕
                                    </button>
                                </div>

                                {/* Item Subtotal */}
                                <p className="item-subtotal">
                                    {formatPrice(item.price * item.quantity)}
                                </p>

                                {/* Remove Button */}
                                <button 
                                    className="remove-btn"
                                    onClick={() => removeProduct(item.id, item.name)}
                                >
                                    ❌
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Clear cart Button */}
            {cartItems.length>0 && (
                <div className="cart-actions">
                    <button className="clear-cart-btn" onClick={clearCart}>
                        🗑️ Clear Cart
                    </button>
                    <button className="checkout-btn"  onClick={() => alert('Checkout coming soon!')}>💳 Proceed to Checkout</button>
                </div>
            )}

        </div>
    )
}

export default ShoppingCart;