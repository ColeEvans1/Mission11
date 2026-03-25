import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";

function CartPage() {
    const navigate = useNavigate();
    const { cart, removeFromCart, clearCart } = useCart();
    const [searchParams] = useSearchParams();
    const returnPage = searchParams.get('returnPage') || '1';

    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">

                    <h2 className="mb-4">Your Cart</h2>

                    {cart.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item: CartItem) => (
                                    <tr key={item.bookID}>
                                        <td>{item.title}</td>
                                        <td>${item.price.toFixed(2)}</td>
                                        <td>{item.quantity}</td>
                                        <td>${item.subtotal.toFixed(2)}</td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeFromCart(item.bookID)}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={3}><strong>Total</strong></td>
                                    <td><strong>${total.toFixed(2)}</strong></td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    )}

                    <div className="d-flex gap-2 mt-3">
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate(`/?page=${returnPage}`)}
                        >
                            Continue Shopping
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={() => clearCart()}
                        >
                            Clear Cart
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CartPage;