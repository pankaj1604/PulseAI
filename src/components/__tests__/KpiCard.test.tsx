import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { KpiCard } from "../dashboard/KpiCard";

describe("KpiCard", () => {
  it("renders title, value, and subtitle", () => {
    render(
      <KpiCard title="Open Tickets" value={12} subtitle="Awaiting triage" />
    );
    expect(screen.getByText("Open Tickets")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Awaiting triage")).toBeInTheDocument();
  });
});
