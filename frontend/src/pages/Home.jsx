import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function Home() {
  const { user } = useAuth();
  return (
    <section className="hero card">
      <div>
        <p className="eyebrow">Apoyo simbólico para creadores</p>
        <h1>Compra un flan, desbloquea contenido y apoya a tus creadores favoritos.</h1>
        <p>
          OnlyFlans permite que creadores publiquen contenido y que seguidores apoyen con donaciones simuladas de flanes.
          Una donación desbloquea acceso permanente al creador completo.
        </p>
        <div className="actions">
          <Link className="button" to="/creators">Explorar creadores</Link>
          {!user && <Link className="button secondary" to="/register">Crear cuenta</Link>}
          {user?.role === "CREATOR" && <Link className="button secondary" to="/creator/dashboard">Ir al panel</Link>}
          {user?.role === "FOLLOWER" && <Link className="button secondary" to="/follower/dashboard">Ir al feed</Link>}
        </div>
      </div>
      <div className="hero-panel">
        <strong>1 flan = Bs. 10</strong>
        <span>Pago simulado</span>
        <span>Publicaciones bloqueadas hasta donar</span>
        <span>Comentarios visibles solo para el creador</span>
      </div>
    </section>
  );
}
