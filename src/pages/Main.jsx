import { useEffect, useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import UserListing from "../components/UserListing";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { getUsers } from "../services/api";

export default function Main() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function fetchUsers() {
        try {
            const data = await getUsers();
            if (!cancelled) setUsers(data);
        } catch (err) {
            if (!cancelled) setError(err.message);
        } finally {
            if (!cancelled) setLoading(false);
        }
        }

        fetchUsers();
        return () => {
            cancelled = true;
        };
    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-paper">
            <Header />

            <main className="mx-auto max-w-3xl px-6 py-10">
                <div className="mb-8 flex items-end justify-between gap-6">
                <div>
                    <h1 className="text-xl text-ink">Members</h1>
                    <p className="mt-1 text-sm text-muted">
                    {loading ? "—" : `${filteredUsers.length} of ${users.length}`}
                    </p>
                </div>
                <div className="w-64">
                    <SearchBar value={query} onChange={setQuery} />
                </div>
                </div>

                {loading && <LoadingState label="Loading members…" />}
                {error && <ErrorState message={error} />}
                {!loading && !error && (
                <UserListing users={filteredUsers} query={query} />
                )}
            </main>
        </div>
    );
}