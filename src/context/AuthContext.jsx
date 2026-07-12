import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "demo_app_phone";

//+254 followed by 9 digits, first of which is 1 or 7.
const phone_pattern = /^\+254[17]\d{8}$/;

/*
 -Validates a phone number string.
 -Returns an empty string when valid, otherwise a readable error.
 */
export function validatePhone(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Phone number is required.";
    if (!trimmed.startsWith("+254")) {
        return "Number must start with the country code +254.";
    }
    if (!phone_pattern.test(trimmed)) {
        return "Enter a valid number, e.g. +254712345678.";
    }
    return "";
}

export function AuthProvider({ children }) {
    const [phone, setPhone] = useState(() => localStorage.getItem(STORAGE_KEY));

    useEffect(() => {
        if (phone) {
        localStorage.setItem(STORAGE_KEY, phone);
        } else {
        localStorage.removeItem(STORAGE_KEY);
        }
    }, [phone]);

    const login = (value) => {
        const error = validatePhone(value);
        if (error) return { success: false, error };
        setPhone(value.trim());
        return { success: true, error: "" };
    };

    const logout = () => setPhone(null);

    const value = {
        phone,
        isAuthenticated: Boolean(phone),
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}