export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="label">// 03 about</div>
        <h2 className="title">Engineer by training, developer by practice</h2>
        <p className="sub"></p>
        <div className="about-grid">
          <div>
            <p>I'm a final-stage Electrical and Computer Engineering student at Addis Ababa University, and I recently completed full-stack training at Mizan Tech Institute.</p>
            <p>My background in control, embedded systems and robotics shapes how I code: break the problem down, test each part, and fix what breaks.</p>
            <p>I'm looking for a full-stack internship where I can ship real business systems and keep learning.</p>
          </div>
          <ul className="path">
            <li><b>Full-Stack Development</b><span>Mizan Tech Institute · completed 2026</span></li>
            <li><b>BSc, Electrical and Computer Engineering</b><span>Addis Ababa University · expected June 2027</span></li>
            <li><b>AI & ML</b><span>Mizan Tech Institute · completed 2026</span></li>
            <li><b>Robotics</b><span>Self taught</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}