import Studio from '@/components/Studio';
import ChristmasWorld from '@/components/ChristmasWorld';

export default function Home() {
  return (
    <main className="noel-home">
      <nav className="top-nav">
        <a className="brand" href="#home"><span className="brand-mark">✦</span> NOËL <i>POST</i></a>
        <div className="nav-links"><a href="#home">The experience</a><a href="#studio">Create a card</a><a href="#how">How it works</a></div>
        <a href="#studio" className="nav-cta">Make a card <span>↗</span></a>
      </nav>
      <section id="home" className="hero3d">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A LITTLE MAGIC, SEALED WITH LOVE</p>
          <h1>A Christmas<br/><em>worth remembering.</em></h1>
          <p className="hero-description">A tiny winter world. A message made just for them. One beautiful link to make someone’s Christmas feel closer.</p>
          <a className="hero-button" href="#studio">Create your Christmas card <span>→</span></a>
          <div className="hero-note"><span className="note-stars">✧ ✦ ✧</span><span>Personal. Magical. Made to be shared.</span></div>
        </div>
        <div className="world-wrap"><div className="world-label"><span className="live-dot"/> AN INTERACTIVE WINTER WORLD <span className="label-line"/></div><ChristmasWorld/><div className="world-caption"><span>01 / THE SNOW GLOBE</span><span>Move your cursor to explore</span></div></div>
        <div className="hero-bottom"><span>NOËL POST — DIGITAL CHRISTMAS LETTERS</span><span>MADE FOR THE ONES YOU LOVE ↓</span></div>
      </section>
      <section id="how" className="how-section">
        <p className="eyebrow">A SMALL GESTURE. A BIG FEELING.</p>
        <h2>Make it yours in <em>three little steps.</em></h2>
        <div className="steps"><article><b>01</b><span className="step-icon">✍</span><h3>Write from the heart</h3><p>Add their name, yours, and a message they’ll want to keep.</p></article><article><b>02</b><span className="step-icon">✧</span><h3>Choose a little magic</h3><p>Pick a festive design and preview your personalised card.</p></article><article><b>03</b><span className="step-icon">↗</span><h3>Send the wonder</h3><p>Create a unique link. They open it to reveal your Christmas surprise.</p></article></div>
      </section>
      <section className="studio-intro"><p className="eyebrow">YOUR CHRISTMAS, YOUR WORDS</p><h2>Let’s make someone <em>smile.</em></h2><p>Fill in the details below. Your card preview comes to life as you write.</p></section>
      <Studio />
      <footer className="site-footer"><a className="brand" href="#home">✦ NOËL <i>POST</i></a><span>Made with a little Christmas magic.</span><a href="#home">Back to the stars ↑</a></footer>
    </main>
  );
}
