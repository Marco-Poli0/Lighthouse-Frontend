import AssessmentDropdown from "../../components/Dropdown/Dropdown";
import { render, screen } from "@testing-library/react";
import { UserWorkRoleData } from "@/api/user";

describe("AssessmentDropdown Component", () => {
  const mockAssessments: UserWorkRoleData[] = [
    {
      user_id: "user-1",
      user_name: "Test User",
      workrole_mastery_level: 2 as UserWorkRoleData["workrole_mastery_level"],
      workrole_id: "devops",
      workrole_name: "DevSecOps Assessment",
    },
    {
      user_id: "user-1",
      user_name: "Test User",
      workrole_mastery_level: 3 as UserWorkRoleData["workrole_mastery_level"],
      workrole_id: "web",
      workrole_name: "Web Development Assessment",
    },
  ];

  test("renders the component with all assessments", () => {
    render(
      <AssessmentDropdown pathname="/dashboard" assessments={mockAssessments} />
    );
    expect(screen.getByText("My Assessments")).toBeInTheDocument();
    expect(screen.getByText("DevSecOps Assessment")).toBeInTheDocument();
    expect(screen.getByText("Web Development Assessment")).toBeInTheDocument();
  });

  test("renders assessments with 'ghost' variant when not matching pathname", () => {
    render(
      <AssessmentDropdown pathname="/dashboard" assessments={mockAssessments} />
    );
    expect(screen.getByText("DevSecOps Assessment")).toBeInTheDocument();
    expect(screen.getByText("Web Development Assessment")).toBeInTheDocument();
  });

  test("renders an assessment with 'filled' variant when the pathname matches", () => {
    render(
      <AssessmentDropdown
        pathname="/dashboard/skill-areas/devops"
        assessments={mockAssessments}
      />
    );
    expect(screen.getByText("DevSecOps Assessment")).toBeInTheDocument();
    // When pathname matches, it renders a Button (not a Link)
    const button = screen.getByText("DevSecOps Assessment").closest("button");
    expect(button).toBeInTheDocument();
    // The other assessment should still be a link
    const link = screen.getByText("Web Development Assessment").closest("a");
    expect(link).toHaveAttribute("href", "/dashboard/skill-areas/web");
  });

  test("dropdown is open if the pathname includes '/skill-areas/'", () => {
    render(
      <AssessmentDropdown
        pathname="/dashboard/skill-areas/webdev"
        assessments={mockAssessments}
      />
    );
    const detailsElement = screen.getByRole("group");
    expect(detailsElement).toHaveAttribute("open");
  });

  test("dropdown is closed if the pathname does not include '/skill-areas/'", () => {
    render(
      <AssessmentDropdown pathname="/dashboard" assessments={mockAssessments} />
    );
    const detailsElement = screen.getByRole("group");
    expect(detailsElement).not.toHaveAttribute("open");
  });
});
