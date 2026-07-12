import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../SearchBar";

describe("SearchBar", () => {
    it("renders the current value and calls onChange as the user types", async () => {
        const handleChange = vi.fn();
        const user = userEvent.setup();

        render(<SearchBar value="" onChange={handleChange} />);

        const input = screen.getByPlaceholderText(/search by name/i);
        await user.type(input, "Leanne");

        expect(handleChange).toHaveBeenCalledTimes(6); // once per character
        expect(handleChange).toHaveBeenLastCalledWith("e");
    });
});