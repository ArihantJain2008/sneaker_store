interface HeroProps {
  onShopClick: () => void
}

export function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">SOLE / SPRING 2025</p>
        <h1>Find your<br /><em>next icon.</em></h1>
        <p className="hero-description">Everyday essentials.<br />Exceptional design.</p>
        <div className="hero-actions">
          <button className="button button-dark" type="button" onClick={onShopClick}>Shop collection <span>↗</span></button>
          <a className="text-link" href="#story">Explore the story <span>↗</span></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-stamp">EST.<br /><strong>2025</strong></div>
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=90" alt="Red and white SOLE sneaker" />
        <div className="hero-caption"><span>01 / 04</span><span>THE EVERYDAY EDIT</span></div>
      </div>
    </section>
  )
}
