import SiteHeader from "@/components/site-header";
import "../blogs.css";

/** Shown instantly while an article opens, so a click always gives feedback. */
export default function BlogPostLoading() {
  return (
    <>
      <SiteHeader />
      <main className="bl bl-post" aria-busy="true" aria-label="Loading article">
        <div className="bl-ph">
          <div className="bl-wrap bl-ph__inner">
            <span className="bl-skel bl-skel--tag" />
            <span className="bl-skel bl-skel--title" />
            <span className="bl-skel bl-skel--title bl-skel--short" />
            <span className="bl-skel bl-skel--line" />
          </div>
        </div>
      </main>
    </>
  );
}
