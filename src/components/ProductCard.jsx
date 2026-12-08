import Button from './Button.jsx';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product, qtyInCart, onAdd }) {
    const outOfStock = product.stock === 0;
    const maxedOut = qtyInCart >= product.stock;

    return (
        <article className="card">
            <div className="card-emoji">{product.emoji}</div>
            <span className="tag">{product.category}</span>
            <h3>{product.name}</h3>
            <p className="muted">⭐ {product.rating}</p>
            <p className="price">{formatPrice(product.price)}</p>

            {outOfStock ? (
                <p className="out">Out of stock</p>
            ) : (
                <Button onClick={() => onAdd(product)} disabled={maxedOut}>
                    {maxedOut ? 'Max in cart' : qtyInCart > 0 ? `Add more (${qtyInCart})` : 'Add to cart'}
                </Button>
            )}
        </article>
    );
}