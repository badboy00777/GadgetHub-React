import Button from './Button.jsx';
import EmptyState from './EmptyState.jsx';
import { formatPrice } from '../data/products.js';

export default function Cart({ open, items, total, onClose, onSetQty, onRemove, onCheckout }) {
    if (!open) return null;

    return (
        <div className="overlay" onClick={onClose}>
            <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
                <div className="cart-head">
                    <h2>Your Cart</h2>
                    <Button variant="ghost" onClick={onClose} aria-label="Close cart">
                        ✕
                    </Button>
                </div>

                {items.length === 0 ? (
                    <EmptyState icon="🛒" title="Your cart is empty" message="Add some gadgets to get started." />
                ) : (
                    <>
                        <ul className="cart-list">
                            {items.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <span className="cart-emoji">{item.emoji}</span>
                                    <div className="cart-info">
                                        <strong>{item.name}</strong>
                                        <span className="muted">{formatPrice(item.price)}</span>
                                        <div className="qty">
                                            <button onClick={() => onSetQty(item.id, item.qty - 1)} disabled={item.qty <= 1}>
                                                −
                                            </button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => onSetQty(item.id, item.qty + 1)} disabled={item.qty >= item.stock}>
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <Button variant="danger" onClick={() => onRemove(item.id)}>
                                        Remove
                                    </Button>
                                </li>
                            ))}
                        </ul>

                        <div className="cart-summary">
                            <div className="cart-total">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <Button onClick={onCheckout}>Proceed to Checkout</Button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}