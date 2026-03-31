import { useNavigate, useParams } from "react-router-dom";
import Welcome from "../components/Welcome";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";
import {useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function PurchasePage() {

    const navigate = useNavigate();
    const { title, bookId } = useParams();
    console.log("URL params:", { title, bookId });
    const {addToCart} = useCart();
    const [price, setPrice] = useState<number>(0);
    const [quantity, setQuantity] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
    const fetchBook = async () => {
        try {
            // Bootstrap Spinner Feature #2 - Show loading spinner while fetching book details
            setLoading(true);
            const response = await fetch(`https://amazontwo-safsten-v3-brfycahrdtgrh6e2.australiaeast-01.azurewebsites.net/Amazon/GetBook/${bookId}`);
            const data = await response.json();
            console.log("Book data fetched:", data);
            setPrice(data.price || data.Price);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching book:", error);
            setLoading(false);
        }
    };
    if (bookId) {
        fetchBook();
    }
}, [bookId]);


    const handleAddToCart = () => {
        const newItem: CartItem = {
            bookID: Number(bookId),
            title: title || "No Book Found",
            price,
            quantity,
            subtotal: quantity * price}
        addToCart(newItem);
        navigate('/cart');
    }

    return(
        <>
        <Welcome />
        
        {/* Bootstrap Spinner - Shows loading indicator while fetching book price */}
        {loading ? (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading book details...</span>
                </div>
            </div>
        ) : (
            <div>
                <h4>How many copies of {title} would you like to purchase?</h4>
                <div>
                    <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min="1" />
                    <button onClick={handleAddToCart}>Add to Cart</button>
                </div>

                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        )}
        </>
    );
}

export default PurchasePage;