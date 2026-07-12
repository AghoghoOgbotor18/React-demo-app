import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../../context/AuthContext";
import Login from "../Login";

function renderLogin() {
    return render(
        <MemoryRouter>
            <AuthProvider>
                <Login />
            </AuthProvider>
        </MemoryRouter>
    );
    }

    describe("Login page", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("shows an error when submitting an invalid number", async () => {
        const user = userEvent.setup();
        renderLogin();

        await user.type(screen.getByLabelText(/phone number/i), "0712345678");
        await user.click(screen.getByRole("button", { name: /continue/i }));

        expect(
        await screen.findByText(/must start with the country code/i)
        ).toBeInTheDocument();
    });

    it("clears the error once a valid number is submitted", async () => {
        const user = userEvent.setup();
        renderLogin();

        const input = screen.getByLabelText(/phone number/i);
        await user.type(input, "+254712345678");
        await user.click(screen.getByRole("button", { name: /continue/i }));

        expect(
        screen.queryByText(/must start with the country code/i)
        ).not.toBeInTheDocument();
    });
});