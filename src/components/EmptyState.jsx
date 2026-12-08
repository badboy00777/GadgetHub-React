// Reusable empty state message
export default function EmptyState({ icon = '🕵️', title, message }) {
    return (
        <div className="empty">
            <div className="empty-icon">{icon}</div>
            <h3>{title}</h3>
            {message && <p>{message}</p>}
        </div>
    );
}