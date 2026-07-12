export default function SearchBar({ value, onChange }) {
    return (
        <div className="relative">
        <label htmlFor="search" className="sr-only">
            Search members by name
        </label>
        <input
            id="search"
            type="text"
            placeholder="Search by name…"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
        />
        </div>
    );
}