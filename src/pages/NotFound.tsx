import { Link } from "react-router-dom";
import { Footer, Header } from "@/site/Chrome";

const NotFound = () => (
  <div className="ws page">
    <Header />
    <main className="lost">
      <div className="wrap">
        <h1>There's no page here</h1>
        <p className="lede">The link may be old or mistyped.</p>
        <Link to="/" className="btn">Back to Main Street</Link>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
