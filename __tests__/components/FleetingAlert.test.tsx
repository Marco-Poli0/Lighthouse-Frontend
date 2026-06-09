import { render, screen, act } from "@testing-library/react";
import FleetingAlert from "../../components/Alert/FleetingAlert";

jest.mock("@/components", () => ({
  Alert: ({ message, variant }: { message: string; variant: string }) => (
    <div data-testid="alert">
      {variant}: {message}
    </div>
  ),
}));

const mockGet = jest.fn();
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: mockGet,
  }),
}));

describe("FleetingAlert", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockGet.mockReset();
    window.history.replaceState = jest.fn();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders nothing when no alert params exist", () => {
    mockGet.mockReturnValueOnce(null); // alert
    mockGet.mockReturnValueOnce(null); // type

    const { container } = render(<FleetingAlert />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders an alert when alert + type are provided", () => {
    mockGet
      .mockImplementationOnce(() => "Test message") // alert
      .mockImplementationOnce(() => "success"); // type

    render(<FleetingAlert />);
    expect(screen.getByTestId("alert")).toHaveTextContent(
      "success: Test message"
    );
  });

  it("removes query params after 3 seconds", () => {
    mockGet
      .mockImplementationOnce(() => "Delayed message") // alert
      .mockImplementationOnce(() => "warning"); // type

    render(<FleetingAlert />);

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(window.history.replaceState).toHaveBeenCalledWith(
      {},
      "",
      expect.not.stringContaining("alert")
    );
    expect(window.history.replaceState).toHaveBeenCalledWith(
      {},
      "",
      expect.not.stringContaining("type")
    );
  });
});
