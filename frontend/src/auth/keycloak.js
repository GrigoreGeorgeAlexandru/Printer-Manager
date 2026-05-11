import Keycloak from "keycloak-js"

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: "Printer-Manager",
  clientId: "frontend-client",
})


export default keycloak