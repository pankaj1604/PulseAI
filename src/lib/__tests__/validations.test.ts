import { describe, it, expect } from "vitest";
import { feedbackSchema, registerSchema } from "../validations";

describe("Validation Schemas", () => {
  it("validates a correct feedback payload", () => {
    const result = feedbackSchema.safeParse({
      title: "Add CSV Export",
      description: "Users want to export filtered feedback tables as CSV.",
      customerName: "Priya Sharma",
      category: "Feature Request",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short passwords on registration", () => {
    const result = registerSchema.safeParse({
      name: "Alex",
      email: "alex@example.com",
      password: "123",
    });
    expect(result.success).toBe(false);
  });
});
