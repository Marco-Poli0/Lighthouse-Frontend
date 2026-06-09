import React from "react";
import { render, screen, act } from "@testing-library/react";
import Dashboard from "../../app/dashboard/page";

import { auth } from "../../auth";
import { getCurrentUser } from "@/hooks/dashboard";

jest.mock("../../auth", () => ({
  auth: jest.fn(),
}));

jest.mock("@/hooks/dashboard", () => ({
  getCurrentUser: jest.fn(),
}));

jest.mock("@/components", () => ({
  __esModule: true,
  SkillCards: React.lazy(() =>
    Promise.resolve({
      default: () => <div>SkillCards</div>,
    })
  ),
  FleetingAlert: () => <div>Successfully logged in</div>,
}));

describe("Dashboard Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders using currentUser.user_name", async () => {
    (getCurrentUser as jest.Mock).mockResolvedValue({
      user_name: "Captain Crunch",
    });

    (auth as jest.Mock).mockResolvedValue({
      user: { name: "Fallback Name" },
    });

    await act(async () => {
      render(await Dashboard());
    });

    expect(
      screen.getByText("Welcome, Captain Crunch")
    ).toBeInTheDocument();
  });

  it("falls back to session user name when user_name is null", async () => {
    (getCurrentUser as jest.Mock).mockResolvedValue({
      user_name: null,
    });

    (auth as jest.Mock).mockResolvedValue({
      user: { name: "Session User" },
    });

    await act(async () => {
      render(await Dashboard());
    });

    expect(
      screen.getByText("Welcome, Session User")
    ).toBeInTheDocument();
  });

  it("falls back to session when currentUser is undefined", async () => {
    (getCurrentUser as jest.Mock).mockResolvedValue(undefined);

    (auth as jest.Mock).mockResolvedValue({
      user: { name: "Only Session User" },
    });

    await act(async () => {
      render(await Dashboard());
    });

    expect(
      screen.getByText("Welcome, Only Session User")
    ).toBeInTheDocument();
  });

  it("renders undefined when both currentUser and session are missing", async () => {
    (getCurrentUser as jest.Mock).mockResolvedValue(undefined);

    (auth as jest.Mock).mockResolvedValue(undefined);

    await act(async () => {
      render(await Dashboard());
    });

    expect(
      screen.getByText("Welcome, undefined")
    ).toBeInTheDocument();
  });

  it("renders SkillCards and FleetingAlert", async () => {
    (getCurrentUser as jest.Mock).mockResolvedValue({
      user_name: "Test User",
    });

    (auth as jest.Mock).mockResolvedValue({
      user: { name: "Test User" },
    });

    await act(async () => {
      render(await Dashboard());
    });

    expect(await screen.findByText("SkillCards")).toBeInTheDocument();
    expect(
      await screen.findByText("Successfully logged in")
    ).toBeInTheDocument();
  });
});
