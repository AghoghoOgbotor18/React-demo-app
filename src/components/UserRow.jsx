import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa"

export default function UserRow({ user }) {
    return (
        <Link
        to={`/users/${user.id}`}
        className="group flex items-center gap-4 border-b border-line px-1 py-4 transition-colors hover:bg-accent-soft"
        >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-xs text-muted group-hover:border-accent group-hover:text-accent">
            {user.name.charAt(0)}
        </span>

        <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] text-ink">
            {user.name}
            </span>
            <span className="block truncate text-[13px] text-muted">
            {user.email}
            </span>
        </span>

        <span className="hidden shrink-0 text-[13px] text-muted sm:block">
            {user.company.name}
        </span>

        <span className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
            <FaArrowRight />
        </span>
        </Link>
    );
}