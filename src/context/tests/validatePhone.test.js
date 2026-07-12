import { describe, it, expect } from "vitest";
import { validatePhone } from "../AuthContext";

describe("validatePhone", () => {
    it("rejects an empty value", () => {
        expect(validatePhone("")).toBe("Phone number is required.");
    });

    it("rejects a number without the +254 country code", () => {
        expect(validatePhone("0712345678")).toBe(
        "Number must start with the country code +254."
        );
    });

    it("rejects a malformed +254 number", () => {
        expect(validatePhone("+25471234")).toMatch(/valid number/i);
    });

    it("accepts a valid +254 number", () => {
        expect(validatePhone("+254712345678")).toBe("");
    });

    it("accepts a valid +254 number starting with 1", () => {
        expect(validatePhone("+254112345678")).toBe("");
    });
});