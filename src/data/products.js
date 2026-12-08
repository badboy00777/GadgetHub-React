export const CATEGORIES = ['All', 'Phones', 'Audio', 'Wearables', 'Accessories'];

export const PRODUCTS = [
    { id: 1, name: 'Nova X Smartphone', category: 'Phones', price: 89999, rating: 4.6, stock: 8, emoji: '📱' },
    { id: 2, name: 'Pixel Lite 5G', category: 'Phones', price: 64999, rating: 4.3, stock: 12, emoji: '📲' },
    { id: 3, name: 'AirBeat Pro Earbuds', category: 'Audio', price: 15999, rating: 4.5, stock: 20, emoji: '🎧' },
    { id: 4, name: 'BassMax Headphones', category: 'Audio', price: 22999, rating: 4.7, stock: 5, emoji: '🎶' },
    { id: 5, name: 'PulseFit Smartwatch', category: 'Wearables', price: 18999, rating: 4.2, stock: 15, emoji: '⌚' },
    { id: 6, name: 'FitBand Mini', category: 'Wearables', price: 6999, rating: 4.0, stock: 0, emoji: '🏃' },
    { id: 7, name: 'FastCharge 65W Adapter', category: 'Accessories', price: 3499, rating: 4.4, stock: 40, emoji: '🔌' },
    { id: 8, name: 'PowerBank 20000mAh', category: 'Accessories', price: 5499, rating: 4.5, stock: 25, emoji: '🔋' },
    { id: 9, name: 'Mechanical Keyboard', category: 'Accessories', price: 9999, rating: 4.6, stock: 10, emoji: '⌨️' },
    { id: 10, name: 'Wireless Mouse', category: 'Accessories', price: 2999, rating: 4.1, stock: 30, emoji: '🖱️' },
    { id: 11, name: 'SoundBox Speaker', category: 'Audio', price: 11999, rating: 4.3, stock: 7, emoji: '🔊' },
    { id: 12, name: 'Nova Tab 10', category: 'Phones', price: 45999, rating: 4.4, stock: 6, emoji: '📟' },
];

export function formatPrice(value) {
    return 'Rs. ' + value.toLocaleString('en-PK');
}