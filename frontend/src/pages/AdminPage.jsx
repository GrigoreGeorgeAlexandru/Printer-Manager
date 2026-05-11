import keycloak from "../auth/keycloak";

export default function AdminPage() {
  const roles =
    keycloak.tokenParsed?.realm_access?.roles || [];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>

      <div className="mt-4">
        <p className="font-semibold">Admin Dashboard</p>

        <p className="mt-2">
          You are logged in as:{" "}
          <strong>{keycloak.tokenParsed?.preferred_username}</strong>
        </p>

        <p className="mt-2">
          Roles:
          <ul className="list-disc ml-6">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </p>
      </div>
    </div>
  );
}