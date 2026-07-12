import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { phone, logout } = useAuth();

    return (
        <header className="border-b border-line">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
                <span
                className="text-lg tracking-tight text-ink"
                style={{ fontFamily: "var(--font-serif)" }}
                >
                    Directory
                </span>

                <div className="flex items-center gap-4 text-sm text-muted">
                <span>{phone}</span>
                <button
                    onClick={logout}
                    className="border border-line px-3 py-1.5 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                    Log out
                </button>
                </div>
            </div>
        </header>
    );
}