import Button from './Button.jsx';

export default function Header({ cartCount, onCartClick }) {
    return (
        <header className="header">
            <div className="container header-inner">
                <h1 className="logo">⚡ GadgetHub</h1>
                <Button variant="ghost" onClick={onCartClick}>
                    🛒 Cart
                    {cartCount > 0 && <span className="badge">{cartCount}</span>}
                </Button>
            </div>
        </header>
    );
}