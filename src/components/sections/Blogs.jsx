import { site } from "../../data/site.js";
import blogs from "../../data/blogs.json";
import Section from "../ui/Section.jsx";
import BlogCard from "../blogs/BlogCard.jsx";

const dev = site.socials.find((s) => s.id === "dev")?.url;

export default function Blogs() {
  return (
    <Section
      id="blogs"
      title="Recent blogs"
      alt
      intro={
        <>
          I write about frontend, mostly things I wish I had found sooner. More
          on{" "}
          <a href={dev} target="_blank" rel="noopener noreferrer">
            DEV<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </>
      }
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((post) => (
          <li key={post.id}>
            <BlogCard post={post} />
          </li>
        ))}
      </ul>
    </Section>
  );
}