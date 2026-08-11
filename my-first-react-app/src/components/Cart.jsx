import {useCart} from '../context/CartContext';
function Cart(){
    const {items, total, itemCount, removeItem, updateQuantity, clearCaart} = useCart();

    if(items.length === 0){
        return <h3>🛒 Cart is empty</h3>
    }

    return (
        <div className="cart">
            <h3>Cart ({itemCount} items)</h3>
            {items.map(item => (
                <div key={item.id}>
                    <span>{item.name} - {item.price} x {item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity)}>
                        -
                    </button>
                    <button onClick={() => updateQuantity(item.id, item.quantity+1)}>
                        + 
                    </button>
                    <button onClick={() => removeItem(item.id)}>❌</button>
                </div>
            ))}
            <h4>Total: ${total.toFixed(2)}</h4>
            <button onClick={clearCart}> Clear Cart </button>
        </div>
    );
}
export default Cart;