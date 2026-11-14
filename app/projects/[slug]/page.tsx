import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import ArrowIcon from "@/components/ArrowIcon";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.name} | Mamun's Portfolio` : "Project | Mamun's Portfolio",
    description: project?.shortDescription,
  };
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="detail-page">
      <section className="detail-hero">
        <div className="container">
          <Link href="/#projects" className="back-link">← All projects</Link>
          <p className="detail-category">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="detail-lead">{project.shortDescription}</p>
          <div className="detail-actions">
            <a className="button button-sun" href={project.liveUrl} target="_blank" rel="noreferrer noopener">Visit live project ↗</a>
            <a className="button button-outline-light" href={project.githubUrl} target="_blank" rel="noreferrer noopener">GitHub repository ↗</a>
          </div>
        </div>
      </section>

      <section className="detail-content">
        <div className="container detail-layout">
          <div className="detail-main">
            <div className="detail-preview">
              <Image src={project.image} alt={`${project.name} preview`} width={900} height={600} priority sizes="(max-width: 1000px) 100vw, 760px" />
            </div>

            <div className="detail-block">
              <h2>About the project</h2>
              <p>{project.description}</p>
            </div>

            <div className="detail-block">
              <h2>What it can do</h2>
              <ul className="check-list is-done">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>

            <div className="detail-block">
              <h2>What I learned</h2>
              <p>{project.challenge}</p>
            </div>

            <div className="detail-block">
              <h2>Ideas for next steps</h2>
              <ul className="check-list is-planned">
                {project.improvements.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="detail-note">
                These are possible improvements, not features currently available in the live version.
              </p>
            </div>
          </div>

          <aside className="detail-aside">
            <div className="aside-card">
              <h3>Technology stack</h3>
              <ul className="stack-list">
                {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
            </div>
            <div className="aside-card">
              <h3>Project links</h3>
              <a className="aside-link" href={project.liveUrl} target="_blank" rel="noreferrer noopener">Live website <span>↗</span></a>
              <a className="aside-link" href={project.githubUrl} target="_blank" rel="noreferrer noopener">Source code <span>↗</span></a>
            </div>
          </aside>
        </div>
      </section>

      <section className="next-project">
        <div className="container">
          <Link href={`/projects/${next.slug}`} className="next-link">
            <span className="next-label">Next project</span>
            <span className="next-name">{next.name}</span>
            <span className="next-arrow" aria-hidden="true"><ArrowIcon size={26} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
