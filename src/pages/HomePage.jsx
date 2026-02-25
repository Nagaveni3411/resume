import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="home-hero">
      <h1>Build a Resume That Gets Read.</h1>
      <p>Calm, structured resume drafting with a live preview shell for premium submission quality.</p>
      <Link to="/builder" className="btn btn-primary">
        Start Building
      </Link>
    </section>
  );
}

export default HomePage;
