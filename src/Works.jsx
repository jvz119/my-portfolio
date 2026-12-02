import { projects } from "./data/projects";

export default function Works() {
  return (
    <section id="works">
      <div className="wrap">
        <div className="label">// 01 works</div>
        <h2 className="title">Things I've built</h2>
        <p className="sub">Projects I designed and built myself, with live demos and source code.</p>
        <div className="grid">
          {projects.map((p) => (
            <article className="win" key={p.title}>
              <div className="win-bar"><i></i><i></i><i></i><span>{p.file}.js</span></div>
              <div className="thumb">{p.img ? <img src={p.img} alt={p.title} /> : "</>"}</div>
              <div className="win-body">
                <h3>{p.title}</h3>
                <div className="stk">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <p>{p.desc}</p>
                <div className="links">
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener">Live demo</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noopener">Code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}