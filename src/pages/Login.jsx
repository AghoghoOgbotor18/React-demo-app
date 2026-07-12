import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        const result = login(phone);
        if (!result.success) {
            setError(result.error);
            return;
        }
        setError("");
        navigate("/", { replace: true });
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-paper px-6">
            <div className="w-full max-w-sm">
                <span
                className="text-2xl text-ink"
                style={{ fontFamily: "var(--font-serif)" }}
                >
                Directory
                </span>
                <p className="mt-2 text-sm text-muted">
                Sign in with your phone number to view the member list.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                    <div>
                        <label htmlFor="phone" className="mb-1.5 block text-sm text-ink">
                            Phone number
                        </label>
                        <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+254712345678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? "phone-error" : undefined}
                        className="w-full border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
                        />
                        {error && (
                        <p id="phone-error" className="mt-2 text-sm text-danger">
                            {error}
                        </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-accent py-2.5 text-sm text-white transition-opacity hover:opacity-90"
                    >
                        Continue
                    </button>
                </form>

                <p className="mt-6 text-xs text-muted">
                    For this demo, any valid number (e.g. +254712345678) will
                    work - there's no real backend check.
                </p>
            </div>
        </div>
    );
}