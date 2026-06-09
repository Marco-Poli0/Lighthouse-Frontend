import Accordion from "../../components/Accordion/Accordion";
import { CustomText } from "../../components/Accordion/Accordion";
import { render, screen } from "@testing-library/react";
const mockInfo: CustomText[] = [
  {
    variant: "knight",
    open: true,
    children: "test",
  },
  {
    variant: "master",
    open: false,
    children: "Lorem Ipsum",
  },
];
describe("Accordion Component", () => {
  it("renders the component open with filled in head, filled in body, and a rendered bookmark image", () => {
    render(
      <Accordion variant={mockInfo[0].variant} open={mockInfo[0].open}>
        {mockInfo[0].children}
      </Accordion>
    );
    expect(screen.getByText("Knight")).toBeInTheDocument();
    expect(screen.getByText("test")).toBeInTheDocument();
    expect(screen.getByRole("group")).toHaveAttribute("open");
    expect(screen.getByAltText("BookmarkStar")).toBeInTheDocument();
  });

  it("renders the component closed with filled in head", () => {
    render(
      <Accordion variant={mockInfo[1].variant} open={mockInfo[1].open}>
        {mockInfo[1].children}
      </Accordion>
    );
    expect(screen.getByText("Master")).toBeInTheDocument();
    expect(screen.getByRole("group")).not.toHaveAttribute("open");
    expect(screen.queryByAltText("BookmarkStar")).not.toBeInTheDocument();
  });
});
