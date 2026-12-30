import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Github, Network } from "lucide-react";
import "./ProjectPage.css";

const DELAY = 4000;

function Slider({ images, title }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced || count < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), DELAY);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  if (!count) return <div className="slider slider--empty">Screenshots coming soon</div>;

  const go = (step) => setIndex((i) => (i + step + count) % count);

  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="slider__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img key={src} src={src} alt={`${title} screenshot ${i + 1}`} />
        ))}
      </div>
      {count > 1 && (
        <>
          <button className="slider__arrow prev" onClick={() => go(-1)} aria-label="Previous image">
            <ChevronLeft size={20} />
          </button>
          <button className="slider__arrow next" onClick={() => go(1)} aria-label="Next image">
            <ChevronRight size={20} />
          </button>
          <div className="slider__dots">
            {images.map((src, i) => (
              <button
                key={src}
                className={i === index ? "on" : ""}
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectPage({ project }) {
  const [showArch, setShowArch] = useState(false);
  const { title, date, text, features, tags, images, github, live, architecture } = project;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="project">
      <a href="#projects" className="project__back">
        <ArrowLeft size={16} /> All projects
      </a>
      <h1>{title}</h1>
      <p className="project__date">{date}</p>

      <Slider images={images} title={title} />

      <div className="project__actions">
        {live && (
          <a className="btn btn--main" href={live} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
        {github && (
          <a className="btn" href={github} target="_blank" rel="noopener noreferrer">
            <Github size={16} /> GitHub
          </a>
        )}
        {architecture && (
          <button className="btn" onClick={() => setShowArch((s) => !s)} aria-expanded={showArch}>
            <Network size={16} /> {showArch ? "Hide architecture" : "Architecture"}
          </button>
        )}
      </div>

      {showArch && architecture && (
        <div className="arch">
          {architecture.image ? (
            <img src={architecture.image} alt={`${title} architecture diagram`} />
          ) : (
            <ol>
              {architecture.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
        </div>
      )}

      <h2 className="title">Overview</h2>
      <p>{text}</p>

      <h2 className="title">What it does</h2>
      <ul className="pts">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2 className="title">Built with</h2>
      <ul className="chips">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </main>
  );
}
