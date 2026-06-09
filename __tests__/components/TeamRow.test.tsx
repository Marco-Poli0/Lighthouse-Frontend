import { render, screen } from "@testing-library/react";
import { TeamRow } from "../../components/Table/TableRows";

jest.mock("../../components/Label/Label", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="label">{children}</div>
  ),
}));

jest.mock("../../components/Button/AvatarButton", () => ({
  __esModule: true,
  default: ({ member }: { member: { user_name: string } }) => (
    <div data-testid="avatar">{member.user_name}</div>
  ),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const mockTeamData = {
  team_id: 3,
  team_name: "Lighthouse",
  team_skills: [
    { skill_name: "React", skill_id: 1 },
    { skill_name: "skill", skill_id: 2 },
    { skill_name: "skill 2", skill_id: 3 },
    { skill_name: "skill again", skill_id: 4 },
    { skill_name: "testing", skill_id: 5 },
  ],
  required_certs: [{ cert_name: "Sec +" }],
  team_members: [
    { user_id: "pham", user_name: "Christopher Pham" },
    { user_id: "owens", user_name: "Tyler Owens" },
    { user_id: "user_k4tefzr198rvtttj7ansh8yg", user_name: "SMarkert" },
    {
      user_id: "6d2cf8e0-41bd-4378-b113-afcca632e9f4",
      user_name: "Christopher Hodge",
    },
  ],
};

const renderRow = async () => {
  render(
    <table>
      <tbody>{await TeamRow({ data: mockTeamData })}</tbody>
    </table>
  );
};

describe("TeamRow", () => {
  it("renders team name", async () => {
    await renderRow();
    expect(screen.getByText("Lighthouse")).toBeInTheDocument();
  });

  it("renders team skills", async () => {
    await renderRow();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("renders required certifications", async () => {
    await renderRow();
    expect(screen.getByText("Sec +")).toBeInTheDocument();
  });

  it("renders team members", async () => {
    await renderRow();
    expect(screen.getByText("Christopher Pham")).toBeInTheDocument();
  });
});