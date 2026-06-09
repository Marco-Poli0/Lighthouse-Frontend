import { render, screen, fireEvent } from "@testing-library/react";
import RadioCardsList from "../../components/RadioCardList/RadioCardList";

describe("RadioCardsList", () => {
  const testQuestions = {
    options: [
      { label: "youngling", value: "0" },
      { label: "padawan", value: "33" },
      { label: "knight", value: "66" },
      { label: "master", value: "100" },
    ],
    name: "Test Answers",
  };

  it("should render correctly", () => {
    const { container } = render(
      <RadioCardsList options={testQuestions.options} name={testQuestions.name} />
    );
    const cards = container.getElementsByClassName("bg-gray-600");

    expect(screen.getByText("youngling")).toBeInTheDocument();
    expect(cards).toHaveLength(testQuestions.options.length - 1);
  });

  it("should change colors when a card is selected", () => {
    const { container } = render(
      <RadioCardsList
        options={testQuestions.options}
        name={testQuestions.name}
        defaultValue="33"
      />
    );
    const cards = container.getElementsByClassName("bg-gray-600");

    expect(cards).toHaveLength(testQuestions.options.length - 1);
  });

  it("should call onChange when selecting a card", () => {
    const mockOnChange = jest.fn();
    render(
      <RadioCardsList
        options={testQuestions.options}
        name="Test Answers"
        onChange={mockOnChange}
      />
    );

    const radioInput = screen.getAllByRole("radio")[1];
    fireEvent.click(radioInput);

    expect(mockOnChange).toHaveBeenCalledWith("33");
  });

  it("should update selected value when clicking a radio button", () => {
    const { container } = render(
      <RadioCardsList options={testQuestions.options} name="Test Answers" />
    );

    const radioInput = screen.getAllByRole("radio")[2];
    fireEvent.click(radioInput);

    const selectedCards = container.getElementsByClassName("bg-[#7e51a1]");
    expect(selectedCards).toHaveLength(1);
  });

  it("uses first option value when no defaultValue is provided", () => {
    const { container } = render(
      <RadioCardsList options={testQuestions.options} name="Test Answers" />
    );

    const selectedCards = container.getElementsByClassName("bg-[#7e51a1]");
    expect(selectedCards).toHaveLength(1);
  });
});
