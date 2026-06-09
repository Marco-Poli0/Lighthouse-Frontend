import {
  LeadershipViewSkillRow,
  SkillLevelData,
} from "../../components/Table/TableRows";
import { MasteryLevel } from "../../components/types";
import { render, screen } from "@testing-library/react";

jest.mock(
  "../../components/Label/Label",
  () =>
    ({ variant }: { variant: React.ReactNode }) =>
      <div data-testid="label">{variant}</div>
);
jest.mock("../../components/ProgressBar/ProgressBar", () => () => (
  <div data-testid="progress-bar" />
));

jest.mock("next/navigation", () => ({
  useRouter: () => jest.fn(),
}));

const mockData: SkillLevelData = {
  skill_name: "JavaScript",
  skill_mastery_level: 45,
};

describe("LeadershipViewUserRow Component", () => {
  it("renders the skill name", async () => {
    render(
      <table>
        <tbody>
          {await LeadershipViewSkillRow({
            data: mockData,
          })}
        </tbody>
      </table>
    );
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
  });

  it("renders the mastery level label", async () => {
    render(
      <table>
        <tbody>
          {await LeadershipViewSkillRow({
            data: mockData,
          })}
        </tbody>
      </table>
    );
    const label = screen.getByTestId("label");
    expect(label).toHaveTextContent("padawan");
  });

  it("renders the progress bar", async () => {
    render(
      <table>
        <tbody>
          {await LeadershipViewSkillRow({
            data: mockData,
          })}
        </tbody>
      </table>
    );
    const progressBar = screen.getByTestId("progress-bar");
    expect(progressBar).toBeInTheDocument();
  });

  it("renders the details icon", async () => {
    render(
      <table>
        <tbody>
          {await LeadershipViewSkillRow({
            data: mockData,
          })}
        </tbody>
      </table>
    );
    const detailsIcon = screen.getByAltText("details icon");
    expect(detailsIcon).toBeInTheDocument();
    expect(detailsIcon).toHaveAttribute("src", "/images/icon-details.svg");
  });
  it("renders the correct mastery level for all ranges", () => {
    const masteryLevels = [
      { mastery: 5, expectedLevel: "youngling" },
      { mastery: 30, expectedLevel: "padawan" },
      { mastery: 70, expectedLevel: "knight" },
      { mastery: 95, expectedLevel: "master" },
    ];

    masteryLevels.forEach(async ({ mastery, expectedLevel }, i) => {
      const mockData = {
        skill_name: "React",
        skill_mastery_level: mastery as MasteryLevel,
        trainers: ["Watson, Jade", "Howle, Hayden"],
      };
      render(
        <table>
          <tbody>
            {await LeadershipViewSkillRow({
              data: mockData,
            })}
          </tbody>
        </table>
      );
      const label = screen.getAllByTestId("label");
      expect(label[i]).toHaveTextContent(expectedLevel);
    });
  });
});
