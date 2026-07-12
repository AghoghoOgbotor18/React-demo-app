import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { getUserById } from "../services/api";
import { FaArrowLeft } from "react-icons/fa";

const FIELDS = [
  { label: "Email", key: "email" },
  { label: "Phone", key: "phone" },
  { label: "Website", key: "website" },
  { label: "Company", key: (u) => u.company.name },
  { label: "Address", key: (u) => `${u.address.street}, ${u.address.city}` },
];

export default function Details() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        setLoading(true);

        async function fetchUser() {
        try {
            const data = await getUserById(id);
            if (!cancelled) setUser(data);
        } catch (err) {
            if (!cancelled) setError(err.message);
        } finally {
            if (!cancelled) setLoading(false);
        }
        }

        fetchUser();
        return () => {
        cancelled = true;
        };
    }, [id]);

    return (
        <div className="min-h-screen bg-paper">
            <Header />

            <main className="mx-auto max-w-3xl px-6 py-10">
                <Link
                to="/"
                className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent w-fit"
                >
                <FaArrowLeft /> Back to members
                </Link>

                {loading && <LoadingState label="Loading record…" />}
                {error && (
                <div className="mt-6">
                    <ErrorState message={error} />
                </div>
                )}

                {!loading && !error && user && (
                <div className="mt-6 border border-line bg-white">
                    <div className="flex items-center gap-4 border-b border-line px-6 py-6">
                    <span className="flex h-12 w-12 items-center justify-center border border-line text-sm text-accent">
                        {user.name.charAt(0)}
                    </span>
                    <div>
                        <h1
                        className="text-xl text-ink"
                        style={{ fontFamily: "var(--font-serif)" }}
                        >
                        {user.name}
                        </h1>
                        <p className="text-sm text-muted">@{user.username}</p>
                    </div>
                    </div>

                    <dl className="divide-y divide-line px-6">
                    {FIELDS.map(({ label, key }) => (
                        <div
                        key={label}
                        className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6"
                        >
                        <dt className="w-28 shrink-0 text-sm text-muted">
                            {label}
                        </dt>
                        <dd className="text-sm text-ink">
                            {typeof key === "function" ? key(user) : user[key]}
                        </dd>
                        </div>
                    ))}
                    </dl>
                </div>
                )}
            </main>
        </div>
    );
}