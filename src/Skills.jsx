const skills = [
  { name: "frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"] },
  { name: "backend", items: ["node", "mysql","PHP","Express"] },
  { name: "engineering", items: ["Python", "MATLAB", "Embedded systems", "Proteus", "AutoCAD"] },
  { name: "AI and ML", items: ["pandas","scikit", "TensorFlow", "Pytorch","Computer vision"] },
  { name: "Robotics", items: ["ROS2","jazz", "Arduino & raspberry", "sensors and actuators"] },
  { name: "workflow", items: ["linux","Git & GitHub", "Debugging", "Documentation"] },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="label">// 02 skills</div>
        <h2 className="title">My toolbox</h2>
        <p className="sub">What I use to design, build and fix software.</p>
        <div className="code">
          <span className="c">// skills.js</span><br />
          <span className="k">const</span> yasmin = {"{"}
          {skills.map((s) => (
            <span className="ind" key={s.name}>
              {s.name}: [{s.items.map((i) => <span className="t" key={i}>{i}</span>)}],
            </span>
          ))}
          {"};"}
        </div>
      </div>
    </section>
  );
}