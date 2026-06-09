import { render, screen } from "@testing-library/react";
import SkillCard from "../../components/SkillCard/SkillCard";

describe("SkillCard", () => {
  it("should correctly render with default props", async () => {
    const skillCard = await SkillCard({
      assessmentName: "SkillTitle",
      assessmentType: "web",
      masteryLevel: 0,
    });
    const { container } = render(skillCard);

    const headers = container.getElementsByClassName("bg-youngling");
    const ring = container.getElementsByClassName(
      "from-[#ffffff] to-current"
    )[0];

    expect(headers).toHaveLength(3);
    expect(screen.getByText("SkillTitle")).toBeInTheDocument();
    expect(screen.getByText(/0/)).toBeInTheDocument();
    expect(screen.getByText("Youngling")).toBeInTheDocument();
    expect(ring).toBeInTheDocument();
  });

  describe("masteryLevel branches", () => {
    it("should render correctly with 0%", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "web",
        masteryLevel: 0,
      });
      const { container } = render(skillCard);

      const headers = container.getElementsByClassName("bg-youngling");
      const ring = container.getElementsByClassName(
        "from-[#ffffff] to-current"
      )[0];

      expect(headers).toHaveLength(3);
      expect(headers[2].innerHTML).toEqual("0%");
      expect(screen.getByText(/Youngling/)).toBeInTheDocument();
      expect(ring).toBeInTheDocument();
    });

    it("should render correctly with 10%", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "web",
        masteryLevel: 10,
      });
      const { container } = render(skillCard);

      const headers = container.getElementsByClassName("bg-padawan");
      const ring = container.getElementsByClassName(
        "from-[#2ef573] to-current"
      )[0];

      expect(headers).toHaveLength(3);
      expect(headers[2].innerHTML).toEqual("10%");
      expect(screen.getByText(/Padawan/)).toBeInTheDocument();
      expect(ring).toBeInTheDocument();
    });

    it("should render correctly with 50%", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "web",
        masteryLevel: 50,
      });
      const { container } = render(skillCard);

      const headers = container.getElementsByClassName("bg-knight");
      const ring = container.getElementsByClassName(
        "from-[#6a93fa] to-current"
      )[0];

      expect(headers).toHaveLength(3);
      expect(headers[2].innerHTML).toEqual("50%");
      expect(screen.getByText(/Knight/)).toBeInTheDocument();
      expect(ring).toBeInTheDocument();
    });

    it("should render correctly with 90%", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "web",
        masteryLevel: 90,
      });
      const { container } = render(skillCard);

      const headers = container.getElementsByClassName("bg-master");
      const ring = container.getElementsByClassName(
        "from-[#ffd22d] to-current"
      )[0];

      expect(headers).toHaveLength(3);
      expect(headers[2].innerHTML).toEqual("90%");
      expect(screen.getByText(/Master/)).toBeInTheDocument();
      expect(ring).toBeInTheDocument();
    });
  });

  describe("assesmentType branches", () => {
    it("should render correctly with DevSecOps Specialist", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "devops",
        masteryLevel: 0,
      });
      render(skillCard);
    });

    it("should render correctly with Web", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "web",
        masteryLevel: 0,
      });
      render(skillCard);
    });

    it("should render correctly with Mobile", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "mobile",
        masteryLevel: 0,
      });
      render(skillCard);
    });

    it("should render correctly with PM", async () => {
      const skillCard = await SkillCard({
        assessmentName: "",
        assessmentType: "pm",
        masteryLevel: 0,
      });
      render(skillCard);
    });
  });
});
