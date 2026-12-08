import { Link } from "../router.jsx";

export default function About() {
  return (
    <main>
      <h2>About</h2>

      <p>
        This page is built in part to demonstrate work for the Charlotte class
        ITIS3135 - Front-End Web Application Development for those sections run
        by Mr. von Briesen. You may find additional information about this
        course at{" "}
        <a href="https://divonbriesen.github.io/teaching/itis3135/">https://divonbriesen.github.io/teaching/itis3135/</a>.
      </p>

      <p>
        This course seeks to provide students relevant experience in front-end
        web application development by building multiple websites using a
        variety of tools and techniques.
      </p>

      <h3>Course Tools</h3>

      <ul>
        <li>VS Code</li>
        <li>Emmet within VS Code</li>
        <li>SFTP via Filezilla</li>
        <li>Git via GitHub Desktop and GitHub.com</li>
        <li>Various Browser tools</li>
        <li>The Accumulus Validator</li>
      </ul>

      <h3>Student Websites</h3>

      <ul>
        <li>
          <a href="https://ittspb123.github.io/">A personal home portfolio</a>
        </li>

        <li>
          <Link to="/">This course site</Link>
        </li>

        <li>
          <a href="https://ittspb123.github.io/itis3135/bikusastudio.co/">A design firm site</a>
          {" "}- representing a fictitious/aspirational design/consulting firm
          for the student and named after them.
        </li>

        <li>
          A Crappy page - intended to do all the bad things,
          so as to avoid them anywhere else
        </li>

        <li>A whimsical product company</li>
        <li>A student/colleague/peer management tool</li>
        <li>A client project website</li>
      </ul>
    </main>
  );
}

// Used by App.jsx for the browser tab title
About.title = "About";
