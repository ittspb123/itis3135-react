import { Link } from "../router.jsx";

// Shown for any address that is not one of the four pages
export default function NotFound() {
  return (
    <main>
      <h2>Page Not Found</h2>

      <p>
        Sorry, that page isn't part of this React site. It only has the Home,
        Introduction, Contract, and About pages.
      </p>

      <p>
        <Link to="/">Go back to the Home page</Link>, or visit the{" "}
        <a href="https://ittspb123.github.io/itis3135/">full course site</a>.
      </p>
    </main>
  );
}

// Used by App.jsx for the browser tab title
NotFound.title = "Page Not Found";
