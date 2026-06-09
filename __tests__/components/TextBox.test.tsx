import { render, screen, fireEvent } from "@testing-library/react";
import TextBox from "../../components/TextBox/TextBox";
import DynTextBox from "../../components/TextBox/DynTextBox";

describe("TextBox Component", () => {
  it("changes container style on focus", () => {
    render(<TextBox placeholder="Enter text" />);
    const inputElement = screen.getByPlaceholderText("Enter text");
    const containerElement = inputElement.parentElement;
    // expect(containerElement).toHaveClass("container");
    fireEvent.focus(inputElement);
    expect(containerElement).toHaveStyle(
      "background-image: linear-gradient(90deg, #8544CE 0%, #635CD5 30.18%, #2E7EE0 70.16%, #2ACAE3 100%)"
    );
  });
  it("renders the input and character count initially as 0", () => {
    render(<DynTextBox maxLength={250} />);
    const inputElement = screen.getByRole("textbox");
    expect(inputElement).toBeInTheDocument();
    expect(inputElement).toHaveValue("");
    expect(screen.getByText(/0\/250/i)).toBeInTheDocument();
  });

  it("updates word count as user types", () => {
    render(<DynTextBox maxLength={250} />);
    const inputElement = screen.getByRole("textbox");
    fireEvent.change(inputElement, { target: { value: "Hello World" } });
    const wordCountElement = screen.getByText(/\/250/i);
    expect(wordCountElement).toHaveTextContent("11/250");
  });
});
