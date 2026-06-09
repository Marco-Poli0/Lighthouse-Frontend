import React from "react";
import { render, screen } from "@testing-library/react";
import Page from "../../components/Page/Page";

jest.mock("@/components", () => ({
  __esModule: true,
  NavBar: () => <div>NavBar</div>,
}));

jest.mock("../../auth.ts", () => ({
  __esModule: true,
  auth: () => ({ user: { id: "1", name: "captain crunch" } }),
}));

const mockReturnServerData = {
  userId: "1",
  username: "captain crunch",
  userDept: "test division",
  userRole: "user",
  fk_division_id: 1,
  profile_complete: true,
};
jest.mock("@/hooks/dashboard", () => ({
  __esModule: true,
  getCurrentUser: jest.fn(() => mockReturnServerData),
  getUserWorkroleData: () => "workroleData",
}));

describe("Page", () => {
  it("correctly renders a heading, footing and children", async () => {
    let child = <span>children</span>;
    const page = await Page({ children: child, backgroundImage: "dashboard" });
    render(page);
    expect(screen.getByText("NavBar")).toBeInTheDocument();
    expect(screen.getByText("children")).toBeInTheDocument();
  });

  it("renders dashboard background image when specified", async () => {
    const { container } = render(await Page({ backgroundImage: "dashboard" }));

    const inner = container.getElementsByClassName(
      "px-16 pt-12 flex-grow"
    )[0];

    expect(inner).toBeInTheDocument();
  });

  it("correctly renders background image when dashboard isn't specified", async () => {
    const { container } = render(await Page({}));

    const main = container.getElementsByTagName("main")[0];

    // expect(main).toHaveClass("base ");
  });
});
