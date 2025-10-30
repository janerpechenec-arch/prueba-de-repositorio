import "../styles/home.css";
import CardProyecto from "../components/CardProyecto";

export default function Proyectos() {
  const proyectos = [
    { titulo: "Sitio Personal", descripcion: "Mi primera web hecha con React.", enlace: "#" },
    { titulo: "Gestor de Tareas", descripcion: "App de tareas con localStorage.", enlace: "#" },
    { titulo: "API de Tareas", descripcion: "Servicio REST para tareas.", enlace: "#" },
  ];

  return (
    <main className="container" style={{ marginTop: "30px" }}>
      <h2>Mis Proyectos</h2>
      <div className="grid">
        {proyectos.map((p, idx) => (<CardProyecto key={idx} {...p} />))}
      </div>
    </main>
  );
}
