import "./ChromaGrid.css";

const ChromaGrid = ({ items = [], className = "" }) => {
  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const handleCardLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--mouse-x", `50%`);
    card.style.setProperty("--mouse-y", `50%`);
  };

  const handleCardClick = (url) => {
    if (!url) return;
    if (url.startsWith("/")) {
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className={`chroma-grid ${className}`}>
      {items.map((c, i) => (
        <article
          key={i}
          className="chroma-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
          onClick={() => handleCardClick(c.url)}
          style={{
            "--card-gradient": c.gradient,
            "--card-border": c.borderColor || "#444",
            cursor: c.url ? "pointer" : "default",
          }}
        >
          {/* overlay دايمًا موجود */}
          <div className="chroma-overlay" />
          <div className="chroma-fade" />

          <div className="chroma-img-wrapper">
            <img src={c.image} alt={c.title} />
          </div>

          <footer className="chroma-info">
            <h3 className="name">{c.title}</h3>
            {c.handle && <span className="handle">{c.handle}</span>}
            <p className="role">{c.subtitle}</p>
          </footer>
        </article>
      ))}
    </div>
  );
};

export default ChromaGrid;
