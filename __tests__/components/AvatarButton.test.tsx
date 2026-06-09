import { cleanup, render, screen } from "@testing-library/react";
import AvatarButton from "../../components/Button/AvatarButton";

describe("Button Component", () => {
  afterEach(() => {
    cleanup();
  });

  const validMember = { user_name: "Jane Smith", user_id: "456" };
  const validData = { team_name: "Dev Team", team_id: 99 };

  jest.mock(
    "../../components/TextTooltip/TextTooltip",
    () =>
      ({ text }: any) =>
        <div>{text}</div>
  );
  it("renders correctly with default props", () => {
    render(
      <AvatarButton
        member={{
          user_name: validMember.user_name,
          user_id: validMember.user_id,
        }}
        data={{
          team_name: validData.team_name,
          team_id: validData.team_id,
        }}
      ></AvatarButton>
    );
    const button = screen.getByRole("button", { name: /JS/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("JS");
  });

  it("returns null and does not render when member.user_name is null", () => {
    const { container } = render(
      <AvatarButton
        member={{ user_name: null, user_id: "789" }}
        data={{ team_name: "QA Team", team_id: 123 }}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it("returns null when member.user_name is an empty string", () => {
    const { container } = render(
      <AvatarButton
        member={{ user_name: "", user_id: "111" }}
        data={{ team_name: "Design Team", team_id: 321 }}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly with a one-word name", () => {
    render(
      <AvatarButton
        member={{ user_name: "Jane", user_id: "789" }}
        data={{ team_name: "Design", team_id: 101 }}
      />
    );
    const button = screen.getByRole("button", { name: /J/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("J");
  });

  it("renders correctly with a single-letter name", () => {
    render(
      <AvatarButton
        member={{ user_name: "J", user_id: "790" }}
        data={{ team_name: "Ops", team_id: 102 }}
      />
    );
    const button = screen.getByRole("button", { name: /J/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("J");
  });
});
