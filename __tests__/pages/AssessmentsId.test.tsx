import Assessment from "../../app/dashboard/skill-areas/[skillAreaId]/page";
import { render, screen } from "@testing-library/react";
import { getCurrentUser } from "@/hooks/dashboard";
import { getAllWorkroleData } from "@/api/user";
import { MasteryLevel } from "components/SkillTypes";

jest.mock("@/components", () => ({
  Button: ({ ...props }) => (
    <button data-testid="button" {...props}></button>
  ),
}));

jest.mock("next/link", () => {
  return function MockLink({ ...props }) {
    return <a data-testid="link" {...props}></a>;
  };
});

jest.mock("@/components/Table/AssembledTables/AssessmentTable", () => {
  return function MockAssessmentTable(props: any) {
    return (
      <div data-testid="assessment-table" data-props={JSON.stringify(props)}>
        Assessment Table
      </div>
    );
  };
});

jest.mock("@/hooks/dashboard", () => ({
  getCurrentUser: jest.fn(),
}));

jest.mock("@/api/user", () => ({
  getAllWorkroleData: jest.fn(),
}));

const mockGetCurrentUser = getCurrentUser as jest.MockedFunction<
  typeof getCurrentUser
>;

const mockGetAllWorkroleData = getAllWorkroleData as jest.MockedFunction<
  typeof getAllWorkroleData
>;

describe("Assessment Page", () => {
  const mockCurrentUser = {
    user_id: "user123",
    name: "Test User",
  };

  const mockParams = Promise.resolve({ skillAreaId: "web" });
  const mockSearchParams = Promise.resolve({ query: "test query" });

  beforeEach(() => {
    jest.clearAllMocks();

    mockGetCurrentUser.mockResolvedValue(mockCurrentUser);

    mockGetAllWorkroleData.mockResolvedValue({
      user_id: "user123",
      user_name: "Test User",
      workrole_id: "web",
      workrole_name: "Web",
      workrole_mastery_level: 75,
    });

  });

  describe("Component Rendering", () => {
    it("renders page title from API workrole_name", async () => {
      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(screen.getByText("Web Skill Levels")).toBeInTheDocument();
    });
  });

  describe("Mastery Level Display", () => {
    it("displays Knight for 75%", async () => {
      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(screen.getByText(/Knight/)).toBeInTheDocument();
      expect(screen.getByText(/75%/)).toBeInTheDocument();
    });

    it("displays Youngling for mastery < 10", async () => {
    mockGetAllWorkroleData.mockResolvedValue({
      user_id: "user123",
      user_name: "Test User",
      workrole_id: "web",
      workrole_name: "Web",
      workrole_mastery_level: 9,
    });

      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(screen.getByText(/Youngling/)).toBeInTheDocument();
    });

    it("displays Master for mastery >= 90", async () => {
    mockGetAllWorkroleData.mockResolvedValue({
      user_id: "user123",
      user_name: "Test User",
      workrole_id: "web",
      workrole_name: "Web",
      workrole_mastery_level: 90,
    });

      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(screen.getByText(/Master/)).toBeInTheDocument();
    });
  });

  describe("AssessmentTable Props", () => {
    it("passes correct props", async () => {
      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      const table = screen.getByTestId("assessment-table");
      const props = JSON.parse(table.getAttribute("data-props")!);

      expect(props).toEqual({
        query: "test query",
        defaultQuery: "test query",
        searchText: "Search your Web skills",
        skillAreaId: "web",
        userId: "user123",
      });
    });
  });

  describe("API Integration", () => {
    it("calls getCurrentUser", async () => {
      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(mockGetCurrentUser).toHaveBeenCalledTimes(1);
    });

    it("calls getAllWorkroleData with correct args", async () => {
      render(
        await Assessment({ params: mockParams, searchParams: mockSearchParams })
      );

      expect(mockGetAllWorkroleData).toHaveBeenCalledWith(
        "user123",
        "web"
      );
    });

    it("returns null if no user", async () => {
      mockGetCurrentUser.mockResolvedValue(null);

      const result = await Assessment({
        params: mockParams,
        searchParams: mockSearchParams,
      });

      expect(result).toBeNull();
    });
  });
});
