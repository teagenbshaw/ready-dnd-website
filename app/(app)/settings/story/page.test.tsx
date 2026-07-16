import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ReadyProvider } from "@/components/ready/ready-provider";
import StorySettingsPage from "./page";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("story settings", () => {
  beforeEach(() => { window.localStorage.clear(); push.mockClear(); });

  it("updates campaign memory without offering a class change", async () => {
    const user = userEvent.setup();
    render(<ReadyProvider><StorySettingsPage /></ReadyProvider>);
    expect(await screen.findByRole("heading", { name: "Deepen your story." })).toBeInTheDocument();
    expect(screen.queryByText(/choose.*class/i)).not.toBeInTheDocument();
    await user.clear(screen.getByLabelText("Campaign name"));
    await user.type(screen.getByLabelText("Campaign name"), "A New Chapter");
    await user.click(screen.getByRole("button", { name: "Health and energy" }));
    await user.click(screen.getByRole("button", { name: "Save story" }));
    expect(push).toHaveBeenCalledWith("/settings");
  });
});
