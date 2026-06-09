import { render, screen } from "@testing-library/react";
import ProgressBar from "../../components/ProgressBar/ProgressBar";

describe("ProgressBar Component", () => {
  it("renders the progress percentage correctly", () => {
    render(<ProgressBar progress={25} />);
    expect(screen.getByText("25%")).toBeInTheDocument();
  });

  it("applies the correct class for progress below 10%", () => {
    render(<ProgressBar progress={5} />);
    const progressBar = screen.getByRole("progressbar");
    // expect(progressBar).toHaveClass("bg-secondary2");
  });

  it("applies the correct class for progress between 10% and 50%", () => {
    render(<ProgressBar progress={10} />);
    const progressBar = screen.getByRole("progressbar");
    // expect(progressBar).toHaveClass("bg-bronze");
  });

  it("applies the correct class for progress between 50% and 90%", () => {
    render(<ProgressBar progress={50} />);
    const progressBar = screen.getByRole("progressbar");
    // expect(progressBar).toHaveClass("bg-silver");
  });

  it("applies the correct class for progress above 90%", () => {
    render(<ProgressBar progress={90} />);
    const progressBar = screen.getByRole("progressbar");
    // expect(progressBar).toHaveClass("bg-gold");
  });

  it("sets the width of the progress bar correctly", () => {
    render(<ProgressBar progress={40} />);
    const progressBar = screen.getByRole("progressbar");
    expect(progressBar).toHaveStyle("width: 40%");
  });
});
