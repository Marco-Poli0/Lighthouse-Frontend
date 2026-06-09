import { render, screen } from "@testing-library/react";
import {
  TeamMemberRow,
  TeamMemberData,
} from "../../components/Table/TableRows";

const mockData: TeamMemberData = {
  user_id: "1",
  user_name: "Tony Hoang",
  teams: [
    { team_name: "Lowdown", team_id: 1 },
    { team_name: "BESKAR", team_id: 2 },
    { team_name: "Lighthouse", team_id: 3 },
    { team_name: "TAK", team_id: 4 },
    { team_name: "FORGE", team_id: 5 },
  ],
  skills: [
    { skill_name: "Javascript", skill_mastery_level: 95 },
    { skill_name: "Unit Testing", skill_mastery_level: 95 },
    { skill_name: "C#", skill_mastery_level: 88 },
    { skill_name: "C# the second", skill_mastery_level: 99 },
    { skill_name: "another skill", skill_mastery_level: 70 },
    { skill_name: "penetration testing", skill_mastery_level: 70 },
    { skill_name: "integration testing", skill_mastery_level: 70 },
  ],
  certifications: [{ cert_name: "Sec+" }],
  workroles: [] // added this to get this page pass.
};

describe("TeamMemberRow", () => {
  it("renders team member information correctly", async () => {
    render(
      <table>
        <tbody>{await TeamMemberRow({ data: mockData })}</tbody>
      </table>
    );

    expect(screen.getByText("Hoang, Tony")).toBeInTheDocument();
    expect(screen.getByText("Lowdown,")).toBeInTheDocument(); // Has a comma at the end of the string because the display is a comma separated list
    expect(screen.getByText("BESKAR,")).toBeInTheDocument();
    expect(screen.getByText("Javascript")).toBeInTheDocument();
    expect(screen.getByText("C#")).toBeInTheDocument();
    expect(screen.getByText("Sec+")).toBeInTheDocument();
  });

  it("applies correct label variants based on skill mastery", async () => {
    const dataWithVaryingMastery: TeamMemberData = {
      ...mockData,
      skills: [
        { skill_name: "Master Skill", skill_mastery_level: 95 },
        { skill_name: "Advanced Skill", skill_mastery_level: 75 },
        { skill_name: "Beginner Skill", skill_mastery_level: 25 },
        { skill_name: "Novice Skill", skill_mastery_level: 5 },
      ],
    };

    render(
      <table>
        <tbody>{await TeamMemberRow({ data: dataWithVaryingMastery })}</tbody>
      </table>
    );

    expect(screen.getByText("Master Skill")).toBeInTheDocument();
    expect(screen.getByText("Advanced Skill")).toBeInTheDocument();
    expect(screen.getByText("Beginner Skill")).toBeInTheDocument();
    expect(screen.getByText("Novice Skill")).toBeInTheDocument();
  });
});
