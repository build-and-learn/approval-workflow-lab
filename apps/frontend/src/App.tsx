import { useAuth0 } from "@auth0/auth0-react";

function App() {
  const {
    isLoading,
    isAuthenticated,
    error,
    user,
    loginWithRedirect,
    logout
  } = useAuth0();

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
        </>
      )}
    </main>
  );
}

export default App;