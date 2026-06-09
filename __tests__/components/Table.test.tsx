import { render, screen } from "@testing-library/react";
import Table, { MasteryInfoIcon } from "../../components/Table/Table";

jest.mock("../../components/Table/Download", () => () => (
  <div data-testid="download-button" />
));

jest.mock("next/navigation", () => ({
  useRouter: () => jest.fn(),
}));

describe("Table Component", () => {
  const headers = ["Name", "Description"];
  const children = (
    <>
      <tr>
        <td>Apple</td>
        <td>A sweet red fruit</td>
      </tr>
      <tr>
        <td>Banana</td>
        <td>A yellow fruit</td>
      </tr>
      <tr>
        <td>Cherry</td>
        <td>A small red fruit</td>
      </tr>
    </>
  );

  interface TableProps {
    key?: string | null;
    headers?: string[];
    children?: React.ReactNode;
    title?: string;
    infoButtonRow?: boolean;
  }

  const renderTable = (props: TableProps = {}) => {
    const { key, ...rest } = props;
    render(
      <Table
        infoButtonRow
        headers={headers}
        children={children}
        searchBar
        title={"fruits"}
      />
    );
  };

  it("renders table with headers and children", () => {
    renderTable();

    headers.forEach((header) => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("A sweet red fruit")).toBeInTheDocument();
  });

  it("renders dynamic headers including infoButtonRow", () => {
    renderTable({ infoButtonRow: true });

    expect(screen.getByText("Info")).toBeInTheDocument();
    headers.forEach((header) => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });
  });

  it("handles complex children content types", () => {
    const complexChildren = (
      <>
        <tr>
          <td>{null}</td>
          <td>{undefined}</td>
        </tr>
        <tr>
          <td>{["Nested", "Array"]}</td>
          <td>
            <span>With JSX</span>
          </td>
        </tr>
      </>
    );

    render(
      <Table
        infoButtonRow={true}
        headers={["info"]}
        children={complexChildren}
      />
    );

    expect(screen.getByText("NestedArray")).toBeInTheDocument();
    expect(screen.getByText("With JSX")).toBeInTheDocument();
    expect(screen.getByText("info")).toBeInTheDocument();
  });

  it("renders the masteryInfoIcon", async () => {
    render(
  <table>
    <tbody>{await MasteryInfoIcon({ title: "info" })}</tbody>
  </table>
);

    expect(screen.getByText("info")).toBeInTheDocument();
  });
  it("handles empty table rows", () => {
  render(
    <Table headers={["Name"]}>
      <></>
    </Table>
  );

  expect(screen.getByText("Name")).toBeInTheDocument();
});
});
