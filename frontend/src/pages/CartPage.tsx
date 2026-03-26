import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";
import 'bootstrap/dist/css/bootstrap.min.css';


function CartPage() {
    const navigate = useNavigate();
    const {cart, removeFromCart} = useCart();
    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
    
    // Bootstrap Progress Bar Feature - Calculate cart progress (items in cart)
    const cartGoal = 10; // Goal: 10 items in cart
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const progressPercentage = Math.min((totalItems / cartGoal) * 100, 100);
    
    return(
    <div className="container mt-4">
        <h2>Your Cart</h2>
        
        {/* Bootstrap Progress Bar Component - Shows progress towards 10 items */}
        {cart.length > 0 && (
            <div className="mb-4">
                <p className="text-muted">Cart Progress: {totalItems}/{cartGoal} items</p>
                <div className="progress" style={{ height: "25px" }}>
                    <div 
                        className="progress-bar bg-success" 
                        role="progressbar" 
                        style={{ width: `${progressPercentage}%` }}
                        aria-valuenow={totalItems} 
                        aria-valuemin={0} 
                        aria-valuemax={cartGoal}
                    >
                        {totalItems >= cartGoal ? "🎉 Goal Max!" : `${Math.round(progressPercentage)}%`}
                    </div>
                </div>
                {totalItems < cartGoal && (
                    <p className="text-muted small mt-2">Add {cartGoal - totalItems} more items to reach your goal!</p>
                )}
            </div>
        )}
        
        <div>{cart.length === 0 ? 
        (<p>Your cart is empty.</p>) : 
        (<ul>
            {cart.map((item: CartItem)=> (
            <li key={`${item.bookID}-${item.quantity}`}>
                {item.title}| Qty:{item.quantity} | Price: ${item.price.toFixed(2)} | Subtotal: ${item.subtotal.toFixed(2)}
                <button onClick={() => {console.log("===REMOVE DEBUG===");
    console.log("Item bookID:", item.bookID, "Type:", typeof item.bookID);
    console.log("Current cart:", cart); removeFromCart(item.bookID)}}>Remove</button>
            </li>
        ))}
        </ul>
        )}
        </div>
        <h3>Total: ${total.toFixed(2)}</h3>
        <button>Checkout</button>
        <button onClick={() => navigate('/projects')}>Continue Browsing</button>
    </div>
    );
}

export default CartPage;