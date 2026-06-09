import { render, screen, act } from "@testing-library/react";
import Alert from "../../components/Alert/Alert";

jest.mock("@/hooks/JoinClasses", () => ({
  __esModule: true,
  default: (classes: string[]) => classes.filter(Boolean).join(" "),
}));

describe("Alert", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders with title, message, and correct role", () => {
    render(
      <Alert
        alertTitle="Notice"
        message="This is a test"
        variant="success"
        autoDismiss={false}
        dismissDelay={5000}
      />
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Notice")).toBeInTheDocument();
    expect(screen.getByText("This is a test")).toBeInTheDocument();
  });

  it("applies the variant class for success", () => {
    const { container } = render(
      <Alert
        message="Success!"
        variant="success"
        autoDismiss={false}
        dismissDelay={5000}
      />
    );

    expect(container.firstChild).toHaveClass("bg-green-50");
  });

  it("auto-dismisses after dismissDelay", () => {
    render(
      <Alert
        message="This will vanish"
        variant="warning"
        autoDismiss={true}
        dismissDelay={3000}
      />
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(screen.getByRole("alert")).toHaveClass("opacity-0");

    act(() => {
      jest.advanceTimersByTime(100); // wait fade out
    });

    // Fully removed
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("does not dismiss when autoDismiss is false", () => {
    render(
      <Alert
        message="Persistent alert"
        variant="error"
        autoDismiss={false}
        dismissDelay={1000}
      />
    );

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Persistent alert")).toBeInTheDocument();
  });
});
