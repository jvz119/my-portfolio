import React from 'react'

function Hero() {
  return (
    <section id="home" className="hero">
  <div className="wrap hero-grid">
    <div className="arch">
      <div className="arch-img">
        <img
  src='/assets/me.jpg'
  alt="Portrait of Yasmin Seid"
  onError={(e) => {
    e.target.style.display = "none";
    e.target.nextElementSibling.style.display = "flex";
  }}
/>
        <div className="ph">YS</div>
      </div>
      <div className="chip a">&lt;React /&gt;</div>
      <div className="chip b">ECE · AAU</div>
    </div>
    <div>
      <div className="status"><i></i> Open to internships</div>
      <h1>I'm Yasmin. I build <em>full-stack</em> web apps that actually work.</h1>
      <p className="lead">Electrical and Computer Engineering student in Addis Ababa University and Full-stack devloper. I turn requirements into responsive software and debug it like an engineer.</p>
      <div className="btns">
        <a href="#works" className="btn solid">See my work</a>
        <a href="assets/Yasmin-Seid-CV.pdf" className="btn" download>Download CV</a>
      </div>
      <div className="social">
        <a href="https://github.com/jvz119" aria-label="GitHub" target="_blank" rel="noopener"><svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg></a>
        <a href="https://www.linkedin.com/in/yasmin-seid-a8b662281/" aria-label="LinkedIn" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg></a>
        <a href="mailto:jvzmeen@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.5l8 5.5 8-5.5V7H4zm16 3.1-8 5.5-8-5.5V17h16v-6.9z"/></svg></a>
      </div>
    </div>
  </div>
</section>
  )
}

export default Hero