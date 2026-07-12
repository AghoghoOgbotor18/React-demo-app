export default function LoadingState({ label = "Loading…" }) {
    return (
        <div className="flex items-center gap-3 py-16 text-sm text-muted">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border border-line border-t-accent" />
        {label}
        </div>
    );
}