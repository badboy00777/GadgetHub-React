import { CATEGORIES } from '../data/products.js';

export default function Filters({ filters, onChange }) {
    const update = (key, value) => onChange({ ...filters, [key]: value });

    return (
        <section className="filters">
            <input
                type="search"
                placeholder="Search gadgets..."
                value={filters.search}
                onChange={(e) => update('search', e.target.value)}
                aria-label="Search products"
            />

            <select
                value={filters.category}
                onChange={(e) => update('category', e.target.value)}
                aria-label="Filter by category"
            >
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                ))}
            </select>

            <select
                value={filters.sort}
                onChange={(e) => update('sort', e.target.value)}
                aria-label="Sort products"
            >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
            </select>

            <label className="checkbox">
                <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) => update('inStockOnly', e.target.checked)}
                />
                In stock only
            </label>
        </section>
    );
}