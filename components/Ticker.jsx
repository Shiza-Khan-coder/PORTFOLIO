const items = ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose", "JWT", "Socket.IO", "Git", "GitHub", "Vercel", "Railway"];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <ul key={k}>{items.map((t) => <li key={t + k}><i>✦</i>{t}</li>)}</ul>
        ))}
      </div>
    </div>
  );
}
