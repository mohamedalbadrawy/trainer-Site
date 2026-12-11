import { useState } from "react";
import { onlinePlan, plans } from "../data.js";
import { waLink } from "../whatsapp.js";

function Price({ price, period }) {
  return (
    <div className="price">
      {price != null ? (
        <>
          <strong>{price.toLocaleString("ar-EG")}</strong>
          <span> ج.م / {period}</span>
        </>
      ) : (
        <>
          <strong className="ask">اطلب السعر</strong>
          <span> / {period}</span>
        </>
      )}
    </div>
  );
}

// كارت الأونلاين: نفس المميزات، والعميل بيختار المدة
function OnlineCard({ plan }) {
  const first = plan.durations.find((d) => d.popular) ?? plan.durations[0];
  const [selectedId, setSelectedId] = useState(first.id);
  const selected = plan.durations.find((d) => d.id === selectedId);
  const hasPrice = selected.price != null;

  return (
    <article className="card plan popular">
      <h3>{plan.name}</h3>

      <div className="seg" role="radiogroup" aria-label="مدة الاشتراك">
        {plan.durations.map((d) => (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={d.id === selectedId}
            className={`seg-opt ${d.id === selectedId ? "on" : ""}`}
            onClick={() => setSelectedId(d.id)}
          >
            <span>{d.label}</span>
            {d.popular && <small>الأكثر طلباً</small>}
          </button>
        ))}
      </div>

      <Price price={selected.price} period={selected.label} />

      <ul className="check-list">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <a
        className="btn btn-primary"
        href={waLink(`أهلاً كابتن، مهتم بباقة "${plan.name}" لمدة ${selected.label}`)}
        target="_blank"
        rel="noreferrer"
      >
        {hasPrice ? "اشترك الآن" : "اسأل عن السعر"}
      </a>
    </article>
  );
}

function PlanCard({ plan }) {
  const hasPrice = plan.price != null;

  return (
    <article className="card plan">
      <h3>{plan.name}</h3>
      <Price price={plan.price} period={plan.period} />
      <ul className="check-list">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        className="btn btn-ghost"
        href={waLink(`أهلاً كابتن، مهتم بباقة "${plan.name}"`)}
        target="_blank"
        rel="noreferrer"
      >
        {hasPrice ? "اشترك الآن" : "اسأل عن السعر"}
      </a>
    </article>
  );
}

export default function Plans() {
  return (
    <section id="plans" className="section alt">
      <div className="container">
        <h2 className="center">الباقات</h2>
        <p className="center sub">اختار الباقة اللي تناسب هدفك وميزانيتك</p>

        <div className={`grid-3 grid-fit ${plans.length === 0 ? "single" : ""}`}>
          <OnlineCard plan={onlinePlan} />
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
