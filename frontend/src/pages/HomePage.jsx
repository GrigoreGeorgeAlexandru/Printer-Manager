import keycloak from "../auth/keycloak";

export default function HomePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Home</h1>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Authenticated:</strong>{" "}
          {keycloak.authenticated ? "Yes" : "No"}
        </p>

        <p>
          <strong>User:</strong>{" "}
          {keycloak.tokenParsed?.preferred_username || "Not logged in"}
        </p>

        <p>
          <strong>Roles:</strong>{" "}
          {keycloak.tokenParsed?.realm_access?.roles?.join(", ") || "None"}
        </p>
      </div>
    </div>
  );
}