import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { CreateRequestForm } from "./features/requests/CreateRequestForm";
interface CurrentUser {
  auth0Id: string;
  authenticated: true;
}

function App() {
  const {
    isLoading,
    isAuthenticated,
    error,
    user,
    getAccessTokenSilently,
    loginWithRedirect,
    logout
  } = useAuth0();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [currentUserError, setCurrentUserError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    let cancelled = false;

    const loadCurrentUser = async () => {
      try {
        const accessToken = await getAccessTokenSilently();
        const response = await fetch(
          `${import.meta.env.VITE_API_URL ?? ""}/api/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        if (!response.ok) {
          throw new Error(`The API returned ${response.status}`);
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("auth0Id" in result) ||
          typeof result.auth0Id !== "string" ||
          !("authenticated" in result) ||
          result.authenticated !== true
        ) {
          throw new Error("The API returned an invalid current-user response");
        }

        if (!cancelled) {
          setCurrentUser({
            auth0Id: result.auth0Id,
            authenticated: true
          });
          setCurrentUserError(null);
        }
      } catch (requestError) {
        if (!cancelled) {
          setCurrentUser(null);
          setCurrentUserError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load the current user"
          );
        }
      }
    };

    void loadCurrentUser();
    return () => {
      cancelled = true;
    };
  }, [getAccessTokenSilently, isAuthenticated]);

  if (isLoading) {
    return <p>Loading authentication...</p>;
  }

  const signup = () =>
    loginWithRedirect({
      authorizationParams: {
        screen_hint: "signup"
      }
    });

  return (
    <main>
      <h1>Approval Workflow Lab</h1>

      {!isAuthenticated ? (
        <>
          {error && <p role="alert">Authentication error: {error.message}</p>}
          <button onClick={signup}>Sign up</button>
          <button onClick={() => loginWithRedirect()}>Log in</button>
        </>
      ) : (
        <>
          <h2>Welcome, {user?.name}</h2>

          <p>Email: {user?.email}</p>
          {currentUser && <p>API session verified.</p>}
          {currentUserError && (
            <p role="alert">Could not verify API session: {currentUserError}</p>
          )}

          <button
            onClick={() =>
              logout({
                logoutParams: {
                  returnTo: `${window.location.origin}/`
                }
              })
            }
          >
            Log out
          </button>

          <CreateRequestForm />
        </>
      )}
    </main>
  );
}

export default App;