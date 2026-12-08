// Reusable button. Variants: primary, ghost, danger
export default function Button({ variant = 'primary', children, ...props }) {
    return (
        <button className={`btn btn-${variant}`} {...props}>
            {children}
        </button>
    );
}