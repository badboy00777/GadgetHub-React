import Button from './Button.jsx';
import { formatPrice } from '../data/products.js';

export default function OrderSuccess({ order, onContinue }) {
    return (
        <section className="panel success">
            <div className="success-icon">✅</div>
            <h3>Order placed successfully!</h3>
            <p>
                Thank you, <strong>{order.customer.name}</strong>. A confirmation will be sent to {order.customer.email}.
            </p>
            <p className="order-id">{order.id}</p>
            <p className="muted">Amount: {formatPrice(order.total)}</p>
            <Button onClick={onContinue}>Continue shopping</Button>
        </section>
    );
}