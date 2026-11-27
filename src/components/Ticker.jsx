import { ticker } from "../data/site.js";

export default function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="mq" aria-hidden="true">
      <div>
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
