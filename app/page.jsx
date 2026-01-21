
export default function Home(){
  return (
    <main className="container">
      <nav className="nav">
        <div className="brand">
          <div className="brandIcon">
            <img src="/images/brand-mark.png" alt="Tsuki Design Lab" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          </div>
          <div>
            <div className="brandName">Tsuki Design Lab</div>
            <div className="brandSub">Design & Innovation</div>
          </div>
        </div>
        <div>
          <a className="btn" href="#product">Product</a>{" "}
          <a className="btn btnPrimary" href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroInner">
          <div className="heroMain">
            <h1 className="h1">Train Visual Skills Through Play</h1>
            <p className="sub">
              StellarVision is a visual-training play kit for children aged 2–8,
              designed to support focus, eye coordination, and visual development.
            </p>
            <a className="btnAccent">View StellarVision</a>
          </div>
          <img className="heroImg" src="/images/stellarvision.jpg" alt="StellarVision"/>
        </div>
      </section>

      <section id="product" className="section">
        <div className="grid">
          <div className="card">
            <div className="cardTitle">Critical Development Stage</div>
            <div className="cardText">Ages 2–8 are crucial for visual and motor development.</div>
          </div>
          <div className="card">
            <div className="cardTitle">Play-based Training</div>
            <div className="cardText">Games and missions replace repetitive drills.</div>
          </div>
          <div className="card">
            <div className="cardTitle">Professional Foundation</div>
            <div className="cardText">Built with occupational therapy and eye-care insights.</div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: hello@tsukilab.design</p>
      </section>
    </main>
  );
}
