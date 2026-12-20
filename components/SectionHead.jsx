export default function SectionHead({ index, label, title, children }) {
  return (
    <div className="sec-head" data-reveal>
      <span className="sec-index mono">{index}<em>/</em>{label}</span>
      <h2>{title}</h2>
      {children && <p className="sec-lede">{children}</p>}
    </div>
  );
}
