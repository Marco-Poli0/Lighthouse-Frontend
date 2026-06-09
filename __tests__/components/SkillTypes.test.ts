import { skillLogo, masteryInfo, MasteryLevel } from "../../components/SkillTypes";

describe("SkillTypes", () => {
  describe("skillLogo", () => {
    it("returns correct logo for devops", () => {
      expect(skillLogo("devops")).toBe("CloudOps.svg");
    });

    it("returns correct logo for web", () => {
      expect(skillLogo("web")).toBe("Web.svg");
    });

    it("returns correct logo for mobile", () => {
      expect(skillLogo("mobile")).toBe("Mobile.svg");
    });

    it("returns correct logo for pm", () => {
      expect(skillLogo("pm")).toBe("SBO.svg");
    });

    it("returns correct logo for design", () => {
      expect(skillLogo("design")).toBe("DesignStudio.svg");
    });

    it("returns correct logo for general", () => {
      expect(skillLogo("general")).toBe("GeneralSofDev.svg");
    });

    it("returns correct logo for security", () => {
      expect(skillLogo("security")).toBe("Security.svg");
    });
  });

  describe("masteryInfo", () => {
    it("returns Youngling for mastery < 10", () => {
      const result = masteryInfo(5 as MasteryLevel);
      expect(result.rank).toBe("Youngling");
      expect(result.bgColor).toBe("bg-youngling");
    });

    it("returns Padawan for mastery >= 10 and < 50", () => {
      const result = masteryInfo(25 as MasteryLevel);
      expect(result.rank).toBe("Padawan");
      expect(result.bgColor).toBe("bg-padawan");
    });

    it("returns Knight for mastery >= 50 and < 90", () => {
      const result = masteryInfo(75 as MasteryLevel);
      expect(result.rank).toBe("Knight");
      expect(result.bgColor).toBe("bg-knight");
    });

    it("returns Master for mastery >= 90", () => {
      const result = masteryInfo(95 as MasteryLevel);
      expect(result.rank).toBe("Master");
      expect(result.bgColor).toBe("bg-master");
    });
  });
});
