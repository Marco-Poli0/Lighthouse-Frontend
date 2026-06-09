import { render, screen } from "@testing-library/react";
import { LeadershipViewAssessmentsRow, LeadershipViewWorkroleRow } from "../../components/Table/TableRows"
import { MasteryLevel } from "../../components/types";

jest.mock("../../components/Alert/DeleteWarning", () => ({
  __esModule: true,
  default: () => <div data-testid="warning-message" />,
}));

jest.mock("../../components/Label/Label", () => ({
  __esModule: true,
  default: ({ variant }: { variant: string }) => (
    <span data-testid={`label-${variant}`}>{variant}</span>
  ),
}));

jest.mock("next/link", () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

describe("LeadershipViewAssessmentsRow", () => {
  const mockData = {
  assessment_id: 1,
  skill_name: "Communication",
  skill_mastery_level: 0 as MasteryLevel,
};

it("renders skill name and link", async () => {
  render(
    <table>
      <tbody>
        {await LeadershipViewAssessmentsRow({
          data: mockData,
          skillAreaId: "123",
        })}
      </tbody>
    </table>
  );

  expect(screen.getByText("Communication")).toBeInTheDocument();

  const link = screen.getByRole("link");
  expect(link).toBeInTheDocument();
})
});

describe("LeadershipViewWorkroleRow", () => {
  const mockData = {
    workrole_name: "Software Engineer",
    workrole_id: 1,
  };

  it("renders workrole name and link", async () => {
    render(await LeadershipViewWorkroleRow({ data: mockData }));

    expect(screen.getByText("Software Engineer")).toBeInTheDocument();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute(
      "href",
      "/dashboard/workroles/1"
    );
  });

  it("renders all labels", async () => {
    render(await LeadershipViewWorkroleRow({ data: mockData }));

    expect(screen.getByTestId("label-youngling")).toBeInTheDocument();
    expect(screen.getByTestId("label-padawan")).toBeInTheDocument();
    expect(screen.getByTestId("label-knight")).toBeInTheDocument();
    expect(screen.getByTestId("label-master")).toBeInTheDocument();
  });
});
