const tiles = [1, 2, 3, 4, 5, 6];

export default function Gallery() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Inside the gym</span>
        <h2 className="section-title">
          Train in <span className="accent">style</span>
        </h2>
        <p className="section-sub">A look at the space, the equipment and the energy.</p>
        <div className="gallery-grid">
          {tiles.map((n) => (
            <div key={n} className={`gallery-item g${n}`}>
              <span>IRONPEAK</span>
              <i style={{ backgroundImage: `url(/images/gallery-${n}.jpg)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}