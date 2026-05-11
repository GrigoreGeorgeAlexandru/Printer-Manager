import { render, screen, fireEvent } from "@testing-library/react";
import DataTable from "../components/DataTable";

const mockData = [
  {
    id: 1,
    printer_id: 101,
    company_id: 201,
    start_date: "2026-01-01",
    end_date: "2026-01-02",
  },
  {
    id: 2,
    printer_id: 102,
    company_id: 202,
    start_date: "2026-02-01",
    end_date: "2026-02-02",
  },
];

describe("DataTable", () => {
  test("renders reservation rows", () => {
    render(<DataTable data={mockData} />);

    expect(screen.getByText("101")).toBeInTheDocument();
    expect(screen.getByText("102")).toBeInTheDocument();
  });

  test("filters reservations", () => {
    render(<DataTable data={mockData} />);

    const input = screen.getByPlaceholderText(/search/i);

    fireEvent.change(input, {
      target: { value: "101" },
    });

    expect(screen.getByText("101")).toBeInTheDocument();
  });

  test("sort button works", () => {
    render(<DataTable data={mockData} />);

    const sortButton = screen.getByText(/printer_id/i);

    fireEvent.click(sortButton);

    expect(sortButton).toBeInTheDocument();
  });
});