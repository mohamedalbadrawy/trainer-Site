import { useState } from "react";
import { Link } from "react-router-dom";
import { transformations } from "../data.js";

// صورة قبل أو بعد. لو الصورة مش متحددة أو مش بتتحمل، بيظهر مربع بدالها.
function Shot({ src, label, name }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="photo-placeholder small">{label}</div>;
  }

  return (
    <div className="ba-photo">
      <img
        src={src}
        alt={`${name} ${label}`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      <span className="ba-tag">{label}</span>
    </div>
  );
}

export default function Transformations({ limit, showMore = false }) {
  const items = limit ? transformations.slice(0, limit) : transformations;

  return (
    <section className="section">
      <div className="container">
        <h2 className="center">نتائج عملائي</h2>
        <p className="center sub">نتائج حقيقية من رحلة عملائي</p>
        <div className="grid-3">
          {items.map((t) => (
            <figure key={t.id} className="card transform">
              <div className="before-after">
                <Shot src={t.before} label="قبل" name={t.name} />
                <Shot src={t.after} label="بعد" name={t.name} />
              </div>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.result}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {showMore && (
          <div className="center more-link">
            <Link className="btn btn-ghost" to="/results">
              شوف كل النتائج
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
