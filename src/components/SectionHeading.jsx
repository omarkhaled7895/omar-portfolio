export default function SectionHeading({ eyebrow, title, accent, sub }) {
  return (
    <>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {sub && <p className="sub">{sub}</p>}
    </>
  );
}
