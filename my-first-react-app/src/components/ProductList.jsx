import {useCart} from '../context/CartContext';
function ProductList(){

    const {addItem} = useCart();

    const products = [
        {id:1, name: "Laptop", price:999},
        {id:2, name: "Phone", price:599},
        {id:3, name: "Tablet", price:399},
        {id:4, name: "Headphones", price:199}
    ];

    return (
        <div>
            <h2>Products</h2>
            {products.map(product =>(
                <div key={product.id}>
                    <span>{product.name} - ${product.price}</span>
                    <button onClick={()=> addItem(product)}>
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}