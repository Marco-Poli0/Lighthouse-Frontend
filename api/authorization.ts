import { auth } from "auth";

const { ORIGIN_URL, AUTH_KEYCLOAK_ID, KEYCLOAK_SERVER_URL, KEYCLOAK_REALM } = process.env;

export const keycloakEndUserSession = async () => {
  const session = await auth();

  if (!session?.idToken)
    return new Error(`Could not get idToken for user: ${session?.user?.id}`);

  try {
    await fetch(
      `${KEYCLOAK_SERVER_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/logout`,
      {
        method: "POST",
        body: new URLSearchParams({
          id_token_hint: session?.idToken,
          post_logout_redirect_uri: ORIGIN_URL as string,
          clientId: AUTH_KEYCLOAK_ID as string,
        }),
      }
    );
  } catch {
    return new Error(`Error ending session for user: ${session?.user?.id}`);
  }

  return null;
};
