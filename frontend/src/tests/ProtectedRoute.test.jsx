import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../routes/ProtectedRoute";

import { vi } from "vitest";


// MOCK KEYCLOAK
vi.mock("../auth/keycloak", () => ({
  default: {
    authenticated: false,
  },
}));

describe("ProtectedRoute", () => {
  test("redirects unauthenticated users", () => {
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <div>Admin Page</div>
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });
});