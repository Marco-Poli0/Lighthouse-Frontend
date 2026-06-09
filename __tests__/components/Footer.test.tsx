import { render, screen } from "@testing-library/react";
import Footer from "../../components/Footer/Footer";

describe("Footer Component", () => {
  it("shows the correct tooltip when hovering over the logo link", () => {
    render(<Footer />);
    expect(
      screen.getByTitle("Business Enterprise Systems Product Innovation")
    ).toBeInTheDocument();
  });
});
