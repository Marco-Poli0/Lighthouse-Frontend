// Mock for next-auth/providers/keycloak
const Keycloak = jest.fn(() => ({
  id: "keycloak",
  name: "Keycloak",
  type: "oauth",
}));

export default Keycloak;
