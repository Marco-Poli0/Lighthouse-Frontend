import { render, screen, fireEvent } from "@testing-library/react";
import AddWorkroleMembersForm from "../../app/dashboard/workroles/[workroleId]/edit-members/AddWorkroleMembersForm";
import { TeamMemberData } from "../../components/Table/TableRows";
import { WorkroleMember } from "../../api/workroles";

const mockSendWorkroleMembers = jest.fn();
const mockRedirect = jest.fn();

jest.mock("@/components", () => ({
  __esModule: true,
  Button: ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
    <button onClick={onClick}>{children}</button>
  ),
  Label: ({ children }: { children: React.ReactNode }) => (
    <span data-testid="label">{children}</span>
  ),
}));

jest.mock("@/hooks/dashboard", () => ({
  sendWorkroleMembers: (...args: unknown[]) => mockSendWorkroleMembers(...args),
}));

jest.mock("next/navigation", () => ({
  redirect: (url: string) => mockRedirect(url),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => (
    <img alt={alt} {...props} />
  ),
}));

jest.mock("../../components/Table/SearchBar", () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => (
    <input data-testid="search-bar" placeholder={title} />
  ),
}));

const mockAllMembers: TeamMemberData[] = [
  {
    user_id: "user-1",
    user_name: "John Doe",
    teams: [{ team_id: 1, team_name: "Team Alpha" }],
    skills: [],
    workroles: [],
    certifications: [{ cert_name: "AWS Certified" }],
  },
  {
    user_id: "user-2",
    user_name: "Jane Smith",
    teams: [
      { team_id: 2, team_name: "Team Beta" },
      { team_id: 3, team_name: "Team Gamma" },
    ],
    skills: [],
    workroles: [],
    certifications: [{ cert_name: "Security+" }, { cert_name: "CISSP" }],
  },
  {
    user_id: "user-3",
    user_name: "Bob Johnson",
    teams: [],
    skills: [],
    workroles: [],
    certifications: [],
  },
];

const mockCurrentMembers: WorkroleMember[] = [
  { user_id: "user-1", user_name: "John Doe" },
];

describe("AddWorkroleMembersForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the form with all members", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("Bob Johnson")).toBeInTheDocument();
  });

  it("renders search bar", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
  });

  it("renders table headers", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Current Team(s)")).toBeInTheDocument();
    expect(screen.getByText("Certs")).toBeInTheDocument();
  });

  it("renders team names for members", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("Team Alpha")).toBeInTheDocument();
    expect(screen.getByText("Team Beta,")).toBeInTheDocument();
    expect(screen.getByText("Team Gamma")).toBeInTheDocument();
  });

  it("renders certifications as labels", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("AWS Certified")).toBeInTheDocument();
    expect(screen.getByText("Security+")).toBeInTheDocument();
    expect(screen.getByText("CISSP")).toBeInTheDocument();
  });

  it("pre-selects current members", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={mockCurrentMembers}
        workroleId="workrole-123"
      />
    );

    const checkmarks = screen.getAllByAltText("checkbox-checked");
    expect(checkmarks.length).toBe(1);
  });

  it("toggles member selection when clicking on row checkbox", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.queryAllByAltText("checkbox-checked")).toHaveLength(0);

    const checkboxes = screen.getAllByAltText("checkbox-unchecked");
    const firstRowCheckbox = checkboxes[1];
    fireEvent.click(firstRowCheckbox.closest("td")!);

    expect(screen.getAllByAltText("checkbox-checked")).toHaveLength(1);

    fireEvent.click(firstRowCheckbox.closest("td")!);

    expect(screen.queryAllByAltText("checkbox-checked")).toHaveLength(0);
  });

  it("selects all members when clicking select all checkbox", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    const selectAllHeader = screen.getAllByAltText("checkbox-unchecked")[0].closest("th");
    fireEvent.click(selectAllHeader!);

    expect(screen.getAllByAltText("checkbox-checked")).toHaveLength(4);
  });

  it("deselects all members when clicking select all with all selected", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={mockAllMembers.map((m) => ({
          user_id: m.user_id,
          user_name: m.user_name,
        }))}
        workroleId="workrole-123"
      />
    );

    expect(screen.getAllByAltText("checkbox-checked")).toHaveLength(4);

    const selectAllHeader = screen
      .getAllByAltText("checkbox-unchecked")[0]
      .closest("th");
    fireEvent.click(selectAllHeader!);

    expect(screen.queryAllByAltText("checkbox-checked")).toHaveLength(0);
  });

  it("renders Save Members and Cancel buttons", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("Save Members")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("calls redirect to workrole detail page when clicking Cancel", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    const cancelButton = screen.getByText("Cancel");
    fireEvent.click(cancelButton);

    expect(mockRedirect).toHaveBeenCalledWith("/dashboard/workroles/workrole-123");
  });

  it("calls sendWorkroleMembers and redirects on submit", async () => {
    mockSendWorkroleMembers.mockResolvedValueOnce({});

    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={mockCurrentMembers}
        workroleId="workrole-123"
      />
    );

    const saveButton = screen.getByText("Save Members");
    fireEvent.click(saveButton);

    await screen.findByText("Save Members");

    expect(mockSendWorkroleMembers).toHaveBeenCalledWith("workrole-123", [
      "user-1",
    ]);
    expect(mockRedirect).toHaveBeenCalledWith(
      "/dashboard/workroles/workrole-123/?alert=Workrole%20updated%20successfully&type=success"
    );
  });

  it("handles empty allMembers array", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={[]}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  });

  it("handles non-array currentMembers gracefully", () => {
    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={null as unknown as WorkroleMember[]}
        workroleId="workrole-123"
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.queryAllByAltText("checkbox-checked")).toHaveLength(0);
  });

  it("logs error when sendWorkroleMembers fails", async () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    const error = new Error("API Error");
    mockSendWorkroleMembers.mockRejectedValueOnce(error);

    render(
      <AddWorkroleMembersForm
        allMembers={mockAllMembers}
        currentMembers={[]}
        workroleId="workrole-123"
      />
    );

    const saveButton = screen.getByText("Save Members");
    fireEvent.click(saveButton);

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleSpy).toHaveBeenCalledWith("Submission error:", error);
    consoleSpy.mockRestore();
  });
});
