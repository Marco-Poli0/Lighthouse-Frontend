import { render, screen } from "@testing-library/react";
import NavBar from "../../components/NavBar/NavBar";
import { UserRole, UserType } from "../../components/UserTypes";
import "@testing-library/jest-dom";
import { UserWorkRoleData } from "@/api/user";

jest.mock("@/hooks/dashboard", () => ({
  getCurrentUser: jest.fn().mockResolvedValue({ user_name: "Captain Crunch" }),
}));

jest.mock("@/api/divisions", () => ({
  getAllDivisions: jest.fn().mockResolvedValue([]),
}));

jest.mock("../../components/NavBar/SignOutButton", () => ({
  __esModule: true,
  default: () => <div>SignOutButton</div>,
}));

const spyNavBarInner = jest.fn((props) => <div>NavBarInner</div>);

jest.mock("../../components/NavBar/NavBarInner", () => ({
  __esModule: true,
  default: (props: any) => spyNavBarInner(props),
}));

jest.mock("../../components/ProfileImage/ProfileImage", () => ({
  __esModule: true,
  default: () => <div>ProfileImage</div>,
}));

jest.mock("../../components/Button/Button", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="button">{children}</div>
  ),
}));

const mockReturnServerData: UserWorkRoleData[] = [
  {
    user_id: "user_id",
    user_name: "user_name",
    workrole_mastery_level: 50,
    workrole_id: "jest",
    workrole_name: "jest workrole",
  },
];

const dummyUser: UserType = {
  userId: "1",
  username: "Captain Crunch",
  userDept: "C-Suite",
  userRole: UserRole.USER,
  userProfilePicture: "profile-pic",
};

const dummyLeader: UserType = {
  userId: "1",
  username: "Captain Crunch",
  userDept: "C-Suite",
  userRole: UserRole.LEADER,
  userProfilePicture: "profile-pic",
};

describe("NavBar Component", () => {
  it("renders the navigation component correctly", async () => {
    spyNavBarInner.mockClear();

    const navbar = await NavBar({
      user: dummyUser,
      workroleData: mockReturnServerData,
    });
    render(navbar);

    expect(screen.getByAltText("navbar-lighthouse-text")).toBeInTheDocument();
    expect(screen.getByText("ProfileImage")).toBeInTheDocument();
    expect(screen.getByText("Captain Crunch")).toBeInTheDocument();
    expect(screen.getByText("View Profile")).toBeInTheDocument();
    // expect(screen.getByTestId("button")).toBeInTheDocument();
    expect(screen.getByAltText("navbar-profile-icon")).toBeInTheDocument();
    expect(screen.getByText("NavBarInner")).toBeInTheDocument();
    expect(screen.getByText("SignOutButton")).toBeInTheDocument();
    expect(screen.getByAltText("navbar-lighthouse-logo")).toBeInTheDocument();

    expect(spyNavBarInner).toHaveBeenCalledTimes(1);
    expect(spyNavBarInner).toHaveBeenCalledWith({
      navLinks: [
        { icon: "icon-dashboard.svg", index: 0, route: "", title: "Dashboard" },
      ],
      workroleData: mockReturnServerData,
    });
  });

  it("add leadership navlink when user is a leader", async () => {
    spyNavBarInner.mockClear();
    const navbar = await NavBar({
      user: dummyLeader,
      workroleData: mockReturnServerData,
    });
    render(navbar);

    expect(spyNavBarInner.mock.calls[0][0].navLinks).toEqual([
      { icon: "icon-dashboard.svg", index: 0, route: "", title: "Dashboard" },
      {
        icon: "icon-group-search.svg",
        index: 1,
        route: "/teams",
        title: "View Teams",
      },
      {
        icon: "icon-badge.svg",
        index: 3,
        route: "/workroles",
        title: "View Workroles",
      },
      {
        icon: "icon-team.svg",
        index: 4,
        route: "/leadership",
        title: "View Members",
      },
      {
        icon: "icon-create-assessment.svg",
        index: 5,
        route: "/manage-workroles",
        title: "Manage Workroles",
      },
    ]);
  });

  it("make sure leadership doesn't show up if not a leader", async () => {
    spyNavBarInner.mockClear();
    const navbar = await NavBar({
      user: dummyUser,
      workroleData: mockReturnServerData,
    });
    render(navbar);

    expect(spyNavBarInner.mock.calls[0][0].navLinks).toEqual([
      { icon: "icon-dashboard.svg", index: 0, route: "", title: "Dashboard" },
    ]);
  });
});

it("adds certifier navlink when user is a certifier", async () => {
  spyNavBarInner.mockClear();

  const dummyCertifier: UserType = {
    ...dummyUser,
    userRole: UserRole.CERTIFIER,
  };

  const navbar = await NavBar({
    user: dummyCertifier,
    workroleData: mockReturnServerData,
  });

  render(navbar);

  expect(spyNavBarInner.mock.calls[0][0].navLinks).toEqual([
    { icon: "icon-dashboard.svg", index: 0, route: "", title: "Dashboard" },
    {
      icon: "icon-pencil.svg",
      index: 6,
      route: "/certifications",
      title: "Certifications",
    },
  ]);
});

it("falls back to user.username when currentUser is null", async () => {
  const { getCurrentUser } = require("@/hooks/dashboard");

  getCurrentUser.mockResolvedValueOnce(null);

  const navbar = await NavBar({
    user: dummyUser,
    workroleData: mockReturnServerData,
  });

  render(navbar);

  expect(screen.getByText("Captain Crunch")).toBeInTheDocument();
});

it("falls back when currentUser.user_name is undefined", async () => {
  const { getCurrentUser } = require("@/hooks/dashboard");

  getCurrentUser.mockResolvedValueOnce({ user_name: undefined });

  const navbar = await NavBar({
    user: dummyUser,
    workroleData: mockReturnServerData,
  });

  render(navbar);

  expect(screen.getByText("Captain Crunch")).toBeInTheDocument();
});

it("calls getCurrentUser", async () => {
  const { getCurrentUser } = require("@/hooks/dashboard");

  await NavBar({
    user: dummyUser,
    workroleData: mockReturnServerData,
  });

  expect(getCurrentUser).toHaveBeenCalled();
});
