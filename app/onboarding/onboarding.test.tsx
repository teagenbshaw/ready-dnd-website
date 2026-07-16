import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ReadyProvider } from "@/components/ready/ready-provider";
import OnboardingPage from "./page";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("Session Zero", () => {
  beforeEach(() => {
    window.localStorage.clear();
    push.mockClear();
  });

  it("completes the optional assessment, recommends a class, and commits permanently", async () => {
    const user = userEvent.setup();
    render(<ReadyProvider><OnboardingPage /></ReadyProvider>);

    expect(screen.getByRole("heading", { name: "Begin your Session Zero." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.click(screen.getByRole("button", { name: "Health and energy" }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.click(screen.getByRole("button", { name: /prefer not to answer/i }));
    await user.click(screen.getByRole("button", { name: "Adaptability" }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.click(screen.getByRole("button", { name: "Flexible exploration" }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.clear(screen.getByLabelText("Character name"));
    await user.type(screen.getByLabelText("Character name"), "Rowan");
    await user.clear(screen.getByLabelText("Campaign name"));
    await user.type(screen.getByLabelText("Campaign name"), "The Northbound Road");
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(screen.getByRole("heading", { name: "Shape your traveler." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Female" }));
    await user.click(screen.getByRole("button", { name: "Strong" }));
    await user.click(screen.getByRole("button", { name: "Deep" }));
    await user.click(screen.getByRole("button", { name: "Braided" }));
    await user.click(screen.getByRole("button", { name: "Black" }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.click(screen.getByText("Strongest match").closest("button")!);
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(screen.getByText("Your base class is permanent.")).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: /cannot be changed/i }));
    await user.click(screen.getByRole("button", { name: /begin the campaign/i }));

    expect(push).toHaveBeenCalledWith("/today");
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem("ready-demo-state-v1") ?? "{}");
      expect(saved.player).toMatchObject({ name: "Rowan", campaignName: "The Northbound Road", characterClass: "Ranger", appearance: { gender: "female", build: "strong", skinTone: "deep", hairStyle: "braided", hairColor: "black" }, onboardingComplete: true });
    });
  });
});
