import { useState } from 'react';
import Button from './Button.jsx';
import { formatPrice } from '../data/products.js';

const INITIAL = { name: '', email: '', phone: '', address: '', payment: 'cod' };

function validate(values) {
    const errors = {};
    if (values.name.trim().length < 3) errors.name = 'Name must be at least 3 characters.';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address.';
    if (!/^\+?\d{10,13}$/.test(values.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a valid phone number (10-13 digits).';
    if (values.address.trim().length < 10) errors.address = 'Address must be at least 10 characters.';
    return errors;
}

export default function CheckoutForm({ total, itemCount, onSubmit, onBack }) {
    const [values, setValues] = useState(INITIAL);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        // Clear the error of the field being edited
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length === 0) onSubmit(values);
    };

    return (
        <section className="panel">
            <h2>Checkout</h2>
            <p className="muted">
                {itemCount} item(s) · Total: <strong>{formatPrice(total)}</strong>
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
                <label>
                    Full name
                    <input name="name" value={values.name} onChange={handleChange} />
                    {errors.name && <span className="error">{errors.name}</span>}
                </label>

                <label>
                    Email
                    <input name="email" type="email" value={values.email} onChange={handleChange} />
                    {errors.email && <span className="error">{errors.email}</span>}
                </label>

                <label>
                    Phone
                    <input name="phone" value={values.phone} onChange={handleChange} placeholder="+923001234567" />
                    {errors.phone && <span className="error">{errors.phone}</span>}
                </label>

                <label>
                    Delivery address
                    <textarea name="address" rows="3" value={values.address} onChange={handleChange} />
                    {errors.address && <span className="error">{errors.address}</span>}
                </label>

                <label>
                    Payment method
                    <select name="payment" value={values.payment} onChange={handleChange}>
                        <option value="cod">Cash on Delivery</option>
                        <option value="card">Credit / Debit Card</option>
                        <option value="wallet">Mobile Wallet</option>
                    </select>
                </label>

                <div className="form-actions">
                    <Button type="button" variant="ghost" onClick={onBack}>
                        ← Back to shop
                    </Button>
                    <Button type="submit">Place Order</Button>
                </div>
            </form>
        </section>
    );
}