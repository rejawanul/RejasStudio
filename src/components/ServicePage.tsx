import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import type { Step } from "@/data/workflow";

interface Props {
  heading: string;
  intro: string;
  features: string[];
  steps: Step[];
  projectIds: string[];
}

export function serviceMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/og.jpg", width: 1200, height: 630, alt: "Reja Studio sports video editing" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "Reja Studio", title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export default function ServicePage({ heading, intro, features, steps, projectIds }: Props) {
  const projects = portfolioProjects.filter((p) => projectIds.includes(p.id));

  return (
    <main className="service-page">
      <div className="wrap">
        <div className="section-header-center">
          <h1 className="section-title">{heading}</h1>
          <p className="section-sub">{intro}</p>
          <p className="service-actions">
            <Link href="/#contact" className="btn btn-red">Contact Me →</Link>
            <Link href="/#pricing" className="btn btn-outline-red">See Pricing</Link>
          </p>
        </div>

        <h2 className="service-subtitle">What I edit</h2>
        <ul className="service-list">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <h2 className="service-subtitle">Sample work</h2>
        <div className="portfolio-grid">
          {projects.map((p) => (
            <a key={p.id} className="video-card" href={p.videoUrl} target="_blank" rel="noopener noreferrer">
              <div className="video-card-thumb">
                <img src={p.thumbnail} alt={p.title} width={1280} height={720} loading="lazy" />
              </div>
              <div className="video-card-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </a>
          ))}
        </div>

        <h2 className="service-subtitle">How it works</h2>
        <ol className="service-list">
          {steps.map((s) => (
            <li key={s.number}>
              <strong>{s.title}.</strong> {s.description}
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
