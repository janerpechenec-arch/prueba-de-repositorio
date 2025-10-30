import "../styles/home.css";

export default function Home() {
  return (
    <main className="container" style={{ marginTop: "30px" }}>
      <section>
        <h2>¡Hola! Soy <span style={{ color: "#007bff" }}> janer esteban</span></h2>
        <p>
          Desarrollador web con pasión por el frontend y el diseño limpio.
          Me encanta crear interfaces simples, rápidas y funcionales.
        </p>
        <img
          src="https://via.placeholder.com/150"
          alt="Foto personal"
          style={{ borderRadius: "50%", marginTop: "20px" }}
        />
        <p style={{ marginTop: "20px" }}>
          Encuéntrame en:
          <br />
          <a href="#">LinkedIn</a> | <a href="#">GitHub</a> | <a href="#">Twitter</a>
        </p>
      </section>
    </main>
  );
}
