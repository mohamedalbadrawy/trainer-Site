import { onlinePlans, plans } from "../data.js";
import { waLink } from "../whatsapp.js";

function PlanCard({ plan }) {
  const hasPrice = plan.price != null;

  return (
    <article className={`card plan ${plan.popular ? "popular" : ""}`}>
      {plan.popular && <span className="popular-tag">الأكثر طلباً</span>}
      <h3>{plan.name}</h3>
      <div className="price">
        {hasPrice ? (
          <>
            <strong>{plan.price.toLocaleString("ar-EG")}</strong>
            <span> ج.م / {plan.period}</span>
          </>
        ) : (
          <>
            <strong className="ask">اطلب السعر</strong>
            <span> / {plan.period}</span>
          </>
        )}
      </div>
      <ul className="check-list">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        className={`btn ${plan.popular ? "btn-primary" : "btn-ghost"}`}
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

        <h3 className="plans-group">التدريب أونلاين</h3>
        <div className="grid-3">
          {onlinePlans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        {plans.length > 0 && (
          <>
            <h3 className="plans-group">باقات أخرى</h3>
            <div className="grid-3 grid-fit">
              {plans.map((p) => (
                <PlanCard key={p.id} plan={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
