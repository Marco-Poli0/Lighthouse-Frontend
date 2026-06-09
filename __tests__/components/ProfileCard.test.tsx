import { render, screen } from "@testing-library/react";
import ProfileCard from "../../components/ProfileCard/Profilecard";
import { MasteryLevel } from "components/types";

const mockSkillData = {
  skill_name: "Network Defense",
  skill_mastery_level: 100 as MasteryLevel,
  workrole_name: undefined,
};
const mockData = {
  user_id: "user123",
  user_name: "John Doe",
  skilldata: mockSkillData,
};

describe("ProfileCard Component", () => {
  it("renders the user's name", async () => {
    render(await ProfileCard({ data: mockData }));
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("returns the correct skill name within in the label", async () => {
    render(await ProfileCard({ data: mockData }));
    expect(screen.getByText("Network Defense")).toBeInTheDocument();
  });

  it("renders the button with an X", async () => {
    render(await ProfileCard({ data: mockData }));
    expect(screen.getByText("X")).toBeInTheDocument();
  });

  it("renders the profile image with alt text", async () => {
    render(await ProfileCard({ data: mockData }));
    const img = await screen.findByAltText("navbar-profile-icon");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/images/icon-profile.svg");
  });
});
