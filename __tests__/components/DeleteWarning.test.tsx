// WarningMessageComponent.test.tsx
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} />;
  },
}));
import { render, screen, fireEvent } from "@testing-library/react";
import WarningMessageComponent from "../../components/Alert/DeleteWarning";



jest.mock("../../api/workroles", () => ({
  deleteWorkrole: jest.fn(),
}));

describe("WarningMessageComponent", () => {
  test("renders delete button", () => {
    render(<WarningMessageComponent type="workrole" workroleId={1} />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  test("opens modal when delete button is clicked", () => {
    render(<WarningMessageComponent type="workrole" workroleId={1} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);

    const modalText = screen.getByText(/are you sure you want to delete this workrole/i);
    expect(modalText).toBeInTheDocument();
  });

  test("closes modal when cancel is clicked", () => {
    render(<WarningMessageComponent type="workrole" workroleId={1} />);
    fireEvent.click(screen.getByRole("button")); // open modal

    const cancelButton = screen.getByText(/cancel/i);
    fireEvent.click(cancelButton);

    expect(screen.queryByText(/are you sure you want to delete this workrole/i)).not.toBeInTheDocument();
  });

  test("closes modal when confirm is clicked", () => {
    render(<WarningMessageComponent type="workrole" workroleId={1} />);
    fireEvent.click(screen.getByRole("button")); // open modal

    const confirmButton = screen.getByText(/confirm/i);
    fireEvent.click(confirmButton);

    expect(screen.queryByText(/are you sure you want to delete this workrole/i)).not.toBeInTheDocument();
  });

  it("handles delete failure", async () => {
  const { deleteWorkrole } = require("../../api/workroles");
  deleteWorkrole.mockRejectedValueOnce(new Error("fail"));

  render(<WarningMessageComponent type="workrole" workroleId={1} />);

  fireEvent.click(screen.getByRole("button"));
  fireEvent.click(screen.getByText(/confirm/i));
});
test("handles assessment delete path", async () => {
  render(<WarningMessageComponent type="assessment" assessmentId={5} />);

  fireEvent.click(screen.getByRole("button")); // open modal
  fireEvent.click(screen.getByText(/confirm/i)); // trigger delete

  expect(
    screen.queryByText(/are you sure you want to delete this assessment/i)
  ).not.toBeInTheDocument();
});

});
