import { useEffect, useReducer } from 'react';

const STORAGE_KEY = 'gadgethub-cart';

function reducer(state, action) {
    switch (action.type) {
        case 'ADD': {
            const existing = state.find((item) => item.id === action.product.id);
            if (existing) {
                return state.map((item) =>
                    item.id === existing.id ? { ...item, qty: Math.min(item.qty + 1, item.stock) } : item
                );
            }
            const { id, name, price, emoji, stock } = action.product;
            return [...state, { id, name, price, emoji, stock, qty: 1 }];
        }
        case 'SET_QTY':
            return state.map((item) =>
                item.id === action.id ? { ...item, qty: Math.max(1, Math.min(action.qty, item.stock)) } : item
            );
        case 'REMOVE':
            return state.filter((item) => item.id !== action.id);
        case 'CLEAR':
            return [];
        default:
            return state;
    }
}

function init() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
        return [];
    }
}

export default function useCart() {
    const [items, dispatch] = useReducer(reducer, [], init);

    // Persist cart on every change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = items.reduce((sum, item) => sum + item.qty, 0);

    return {
        items,
        total,
        count,
        addItem: (product) => dispatch({ type: 'ADD', product }),
        setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
        removeItem: (id) => dispatch({ type: 'REMOVE', id }),
        clearCart: () => dispatch({ type: 'CLEAR' }),
    };
}