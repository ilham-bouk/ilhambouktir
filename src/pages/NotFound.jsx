import Seo from "../components/Seo.jsx";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <Seo
        title="Page not found"
        description="This page doesn't exist."
        noindex
      />
      <div>
        <p className="text-7xl font-extrabold text-link">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The page you are looking for doesn&rsquo;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/">Back home</Button>
          <Button
            to={{ pathname: "/", hash: "#projects" }}
            variant="secondary"
          >
            See my projects
          </Button>
        </div>
      </div>
    </section>
  );
}