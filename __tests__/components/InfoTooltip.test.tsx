import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import InfoTooltip from "../../components/InfoTooltip/InfoTooltip";

const mockCreatePortal = jest.fn((element) => element);
jest.mock("react-dom", () => ({
  ...jest.requireActual("react-dom"),
  createPortal: (element: React.ReactNode) => mockCreatePortal(element),
}));

describe("InfoTooltip Component", () => {
  beforeEach(() => {
    mockCreatePortal.mockClear();
  });
  afterEach(() => {
    cleanup();
  });

  it("renders the info icon", () => {
    render(<InfoTooltip>Tooltip content</InfoTooltip>);
    const icon = screen.getByAltText("info icon");
    expect(icon).toBeInTheDocument();
  });

  it("shows tooltip content on hover", () => {
    render(
      <InfoTooltip>
        <div data-testid="tooltip-content">Tooltip content</div>
      </InfoTooltip>
    );

    expect(screen.queryByTestId("tooltip-content")).not.toBeInTheDocument();

    const icon = screen.getByAltText("info icon");
    fireEvent.mouseEnter(icon.parentElement!);

    expect(screen.getByTestId("tooltip-content")).toBeInTheDocument();
    expect(screen.getByText("Tooltip content")).toBeInTheDocument();
  });

  it("hides tooltip content when mouse leaves", () => {
    render(
      <InfoTooltip>
        <div data-testid="tooltip-content">Tooltip content</div>
      </InfoTooltip>
    );

    const icon = screen.getByAltText("info icon");
    fireEvent.mouseEnter(icon.parentElement!);

    expect(screen.getByTestId("tooltip-content")).toBeInTheDocument();

    fireEvent.mouseLeave(icon.parentElement!);

    expect(screen.queryByTestId("tooltip-content")).not.toBeInTheDocument();
  });
});
