import { cleanup, render, screen } from "@testing-library/react";
import Button from "../../components/Button/Button";

describe("Button Component", () => {
  afterEach(() => {
    cleanup();
  });
  it("renders correctly with default props", () => {
    render(<Button>Click Me</Button>);
    const button = screen.getByRole("button", { name: /Click Me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Click Me");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base bg-transparent text-primary border-2 border-primary hover:bg-fade-10"
    // );
  });

  it('renders correctly with the "filled" variant', () => {
    render(<Button variant="filled">Filled Button</Button>);
    const button = screen.getByRole("button", { name: /Filled Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Filled Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base bg-gray-800 text-white border-2 border-gray-800 hover:bg-gray-900 hover:border-gray-900"
    // );
  });

  it('renders correctly with the "ghost" variant', () => {
    render(<Button variant="ghost">Ghost Button</Button>);
    const button = screen.getByRole("button", { name: /Ghost Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Ghost Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base bg-transparent text-white border-2 border-transparent hover:bg-fade-10"
    // );
  });

  it('renders correctly with the "primary-outline" variant', () => {
    render(<Button variant="primary-outline">Outline Button</Button>);
    const button = screen.getByRole("button", { name: /Outline Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Outline Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base bg-transparent text-primary border-2 border-primary hover:bg-fade-10"
    // );
  });
  it('renders correctly with the "disabled" variant', () => {
    render(<Button variant="disabled">Outline Button</Button>);
    const button = screen.getByRole("button", { name: /Outline Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Outline Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base bg-fade-10 border-2 border-dark-grey text-dark-grey"
    // );
  });
  it('renders correctly with the "small" size', () => {
    render(<Button size="small">Small Button</Button>);
    const button = screen.getByRole("button", { name: /Small Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Small Button");
    // expect(button).toHaveClass("text-sm");
  });

  it('renders with both "small" size and "filled" variant', () => {
    render(
      <Button size="small" variant="filled">
        Small Filled Button
      </Button>
    );
    const button = screen.getByRole("button", { name: /Small Filled Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Small Filled Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-sm bg-gray-800 text-white border-2 border-gray-800 hover:bg-gray-900 hover:border-gray-900"
    // );
  });

  it("renders the lack of a classname", () => {
    render(<Button className="bg-black">my example button</Button>);
    const button = screen.getByRole("button", { name: /my example button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("my example button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-base font-medium bg-transparent text-primary border-2 border-primary hover:bg-fade-10 bg-black"
    // );
  });

  it('renders with "custom" variant', () => {
    render(<Button variant="custom">Small custom Button</Button>);
    const button = screen.getByRole("button", { name: /Small custom Button/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Small custom Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-sm bg-gray-800 text-white border-2 border-gray-800 hover:bg-gray-900 hover:border-gray-900"
    // );
  });
  it('renders with "filled-light" variant', () => {
    render(<Button variant="filled-light">Small filled-light Button</Button>);
    const button = screen.getByRole("button", {
      name: /Small filled-light Button/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Small filled-light Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-sm bg-gray-800 text-white border-2 border-gray-800 hover:bg-gray-900 hover:border-gray-900"
    // );
  });
  it('renders with "primary" variant', () => {
    render(<Button variant="primary">Small primary Button</Button>);
    const button = screen.getByRole("button", {
      name: /Small primary Button/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Small primary Button");
    // expect(button).toHaveClass(
    //   "Button_base_button text-sm bg-gray-800 text-white border-2 border-gray-800 hover:bg-gray-900 hover:border-gray-900"
    // );
  });
});
