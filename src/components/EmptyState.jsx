export default function EmptyState({ query }) {
    return (
        <div className="border-t border-line py-16 text-center">
        <p className="text-[15px] text-ink">No members match “{query}”.</p>
        <p className="mt-1 text-sm text-muted">
            Try a different spelling or clear the search.
        </p>
        </div>
    );
}