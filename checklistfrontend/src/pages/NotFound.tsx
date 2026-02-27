import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Layout>
      <section className="flex items-center justify-center py-32 px-4">
        <div className="text-center">
          <h1 className="mb-4 text-6xl font-bold text-primary">404</h1>
          <p className="mb-6 text-lg text-muted-foreground">Oops! Page not found</p>
          <Link to="/" className="text-accent hover:underline">
            Return to Home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
