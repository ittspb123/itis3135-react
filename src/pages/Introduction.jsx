export default function Introduction() {
  return (
    <main>
      <h2>Introduction</h2>

      <h6>Precious M. Bikusa ~ Patient Beaver</h6>

      <figure>
        <img
          src="/images/precious_bikusa.jpg"
          alt="Precious Bikusa"
          width="260"
          height="260"
        />
        <figcaption>Precious Bikusa, Patient Beaver</figcaption>
      </figure>

      <p>
        Hi, my name is Precious Bikusa. I'm 21 years old and I transferred as a
        junior studying Computer Science with a concentration in cyber security
        at UNC Charlotte. Outside of class, I enjoy working out, reading, and
        cooking new recipes.
      </p>

      <ul>
        <li>
          <strong>Personal Background:</strong>{" "}
          I was born and raised in Charlotte, NC, and my parents immigrated
          to the United States from DR Congo.
        </li>

        <li>
          <strong>Professional Background:</strong>{" "}
          I work as a hair braider in my Mom's salon.
        </li>

        <li>
          <strong>Academic Background:</strong>{" "}
          Computer Science, junior year, concentrating in Cyber Security.
        </li>

        <li>
          <strong>Primary Work Computer:</strong>{" "}
          Lenovo ThinkPad T14 Gen 1 laptop, Windows 11 Pro 64-bit
          (Version 23H2).
        </li>

        <li>
          <strong>Primary Work Location:</strong>{" "}
          The campus library.
        </li>

        <li>
          <strong>Alternate Computer &amp; Location:</strong>{" "}
          Campus computers in the library, or my ThinkCentre desktop at home.
        </li>

        <li>
          <strong>Courses I'm Taking, &amp; Why:</strong>

          <ol>
            <li>MATH1241 - Calculus I: Required math credit.</li>

            <li>
              ITSC2600 - Computer Science Program, Identity, Career:
              Required class.
            </li>

            <li>
              ITSC3160 - Database Design and Implementation:
              Interested in learning more about databases.
            </li>

            <li>
              ITIS3135 - Front-End Web Application Development:
              Required class.
            </li>

            <li>
              ITSC2181 - Introduction to Computer Systems:
              Required class.
            </li>
          </ol>
        </li>

        <li>
          <strong>Something to Remember Me By:</strong>{" "}
          I'm the youngest of five siblings.
        </li>
      </ul>

      <blockquote>
        "Do the best you can until you know better.
        Then when you know better, do better."
        <br />
        ~ Maya Angelou
      </blockquote>
    </main>
  );
}

// Used by App.jsx for the browser tab title
Introduction.title = "Introduction";
