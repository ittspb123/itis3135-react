import { Link } from "../router.jsx";

// The full course site, for links to pages that are not part of this React copy
const COURSE_SITE = "https://ittspb123.github.io/itis3135/";

export default function Header() {
  return (
    <header>
      <img
        src="/images/patient_beaver.png"
        alt="Patient Beaver mascot holding a branch"
        width="130"
        height="130"
      />

      <h1>Precious Bikusa's Patient Beaver | ITIS3135</h1>

      <p><em>Building something better, one branch at a time.</em></p>

      <nav aria-label="Primary navigation">
        <Link to="/">Home</Link> |{" "}
        <Link to="/introduction">Introduction</Link> |{" "}
        <Link to="/contract">Contract</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      {/* The secondary-nav class styles this smaller menu of other projects,
          the same as on the course site. */}
      <nav className="secondary-nav" aria-label="Other projects">
        <a href={COURSE_SITE + "stuff/wEiRd%20Page-Name%F0%9F%A4%A1.htm"}>CRAPpy Page</a> |{" "}
        <a href={COURSE_SITE + "bikusastudio.co/"}>Bikusa Studio</a> |{" "}
        <a href={COURSE_SITE + "patientbeaver/"}>Patient Beaver Dental</a> |{" "}
        <a href={COURSE_SITE + "hobby/"}>Hobby</a>
      </nav>
    </header>
  );
}
