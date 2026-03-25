import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartSummary = () => {
    const navigate = useNavigate();
    const { cart } = useCart();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);

    if (totalItems === 0) return null;  // hide if cart is empty

    return (
        <div
            style={{
                position: "fixed",
                top: "10px",
                right: "20px",
                background: "#f8f9fa",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                fontSize: "16px",
                zIndex: 1000
            }}
            onClick={() => navigate('/cart')}
        >
            🛒
            <span className="badge bg-danger rounded-pill ms-1">
                {totalItems}
            </span>
            <span className="ms-2"><strong>${totalAmount.toFixed(2)}</strong></span>
        </div>
    );
}

export default CartSummary;