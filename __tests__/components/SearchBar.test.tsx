import { render, screen, fireEvent, act } from "@testing-library/react";
import SearchBar from "../../components/Table/SearchBar";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: mockReplace,
  }),
}));

describe("SearchBar", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders with default value", () => {
    render(<SearchBar defaultValue="test" title="Search" />);

    const input = screen.getByPlaceholderText("Search");
    expect(input).toHaveValue("test");
  });

  it("renders with title as placeholder", () => {
    render(<SearchBar defaultValue="" title="Search Members" />);

    expect(screen.getByPlaceholderText("Search Members")).toBeInTheDocument();
  });

  it("updates value on change", () => {
    render(<SearchBar defaultValue="" title="Search" />);

    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "new value" } });

    expect(input).toHaveValue("new value");
  });

  it("calls router.replace with debounce after typing", async () => {
    render(<SearchBar defaultValue="" title="Search" />);

    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "test query" } });

    expect(mockReplace).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(mockReplace).toHaveBeenCalledWith("?query=test%20query");
  });

  it("clears timeout on unmount", () => {
    const { unmount } = render(<SearchBar defaultValue="" title="Search" />);

    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "test" } });

    unmount();

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("debounces multiple rapid changes", () => {
    render(<SearchBar defaultValue="" title="Search" />);

    const input = screen.getByPlaceholderText("Search");

    fireEvent.change(input, { target: { value: "a" } });
    act(() => {
      jest.advanceTimersByTime(100);
    });

    fireEvent.change(input, { target: { value: "ab" } });
    act(() => {
      jest.advanceTimersByTime(100);
    });

    fireEvent.change(input, { target: { value: "abc" } });
    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith("?query=abc");
  });
});
