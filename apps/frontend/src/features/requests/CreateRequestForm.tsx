import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

export function CreateRequestForm() {
  const { getAccessTokenSilently } = useAuth0();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");

    try {
      const token = await getAccessTokenSilently();

      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          description
        })
      });

      if (!response.ok) {
        throw new Error(
          `Request failed: ${response.status}`
        );
      }

      setMessage("Request created successfully.");
      setTitle("");
      setDescription("");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Request</h2>

      <label>
        Title
        <input
          value={title}
          onChange={event =>
            setTitle(event.target.value)
          }
          required
          maxLength={200}
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={event =>
            setDescription(event.target.value)
          }
          required
        />
      </label>

      <button type="submit">
        Save Draft
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}