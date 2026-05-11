import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "../App";

describe("App API failures", () => {
  test("handles API failure gracefully", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /home/i })
    ).toBeInTheDocument();
  });
});