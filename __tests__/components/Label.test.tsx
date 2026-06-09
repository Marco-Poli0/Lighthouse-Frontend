import { cleanup, render, screen } from "@testing-library/react";
import Label from "../../components/Label/Label";

describe("Label Component", () => {
  afterEach(() => {
    cleanup();
  });
  it("Renders text correctly when text is added between label when youngling", () => {
    render(<Label variant="youngling">testing text</Label>);
    const label = screen.getByText("testing text");
    // expect(label).toHaveClass("youngling");
  });

  it("Renders text correctly when text is added between label when not youngling", () => {
    render(<Label variant="master">testing text</Label>);
    const label = screen.getByText("testing text");
    // expect(label).toHaveClass("master");
  });

  it("Renders correctly with youngling props", () => {
    render(<Label variant="youngling" />);
    const label = screen.getByText("Youngling");
    // expect(label).toHaveClass("youngling");
  });

  it("Renders correctly with padawan props", () => {
    render(<Label variant="padawan" />);
    const label = screen.getByText("Padawan");
    // expect(label).toHaveClass("padawan");
  });

  it("Renders correctly with knight props", () => {
    render(<Label variant="knight" />);
    const label = screen.getByText("Knight");
    // expect(label).toHaveClass("knight");
  });

  it("Renders correctly with master props", () => {
    render(<Label variant="master" />);
    const label = screen.getByText("Master");
    // expect(label).toHaveClass("master");
  });

  it("Renders correctly with primary props", () => {
    render(<Label variant="primary" />);
    const label = screen.getByText("Primary");
    // expect(label).toHaveClass("primary");
  });

  it("Renders correctly with certs props", () => {
    render(<Label variant="certs" />);
    const label = screen.getByText("Certs");
    // expect(label).toHaveClass("certs");
  });
});
