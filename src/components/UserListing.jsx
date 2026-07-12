import UserRow from "./UserRow";
import EmptyState from "./EmptyState";

export default function UserListing({ users, query }) {
    if (users.length === 0) {
        return <EmptyState query={query} />;
    }

    return (
        <div className="border-t border-line">
            {users.map((user) => (
                <UserRow key={user.id} user={user} />
            ))}
        </div>
    );
}