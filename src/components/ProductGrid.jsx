import ProductCard from './ProductCard.jsx';
import EmptyState from './EmptyState.jsx';

export default function ProductGrid({ products, cartItems, onAdd }) {
    if (products.length === 0) {
        return (
            <EmptyState
                title="No products found"
                message="Try a different search or clear the filters."
            />
        );
    }

    return (
        <div className="grid">
            {products.map((product) => {
                const inCart = cartItems.find((item) => item.id === product.id);
                return (
                    <ProductCard
                        key={product.id}
                        product={product}
                        qtyInCart={inCart ? inCart.qty : 0}
                        onAdd={onAdd}
                    />
                );
            })}
        </div>
    );
}