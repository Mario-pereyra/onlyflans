import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";
import { EmptyState, ErrorMessage } from "../components/Status.jsx";

function CreatorCard({ creator }) {
  return (
    <article className="creator-card card">
      {creator.bannerImageUrl && <img className="creator-banner" src={creator.bannerImageUrl} alt="Banner del creador" />}
      <div className="creator-card-content">
        {creator.profileImageUrl && <img className="avatar" src={creator.profileImageUrl} alt={creator.publicName} />}
        <h3>{creator.publicName}</h3>
        <p>{creator.bio || "Sin biografía."}</p>
        {creator.goal && <p className="goal-mini"><strong>Meta:</strong> {creator.goal.title}</p>}
        <div className="badge-row">
          {creator.isFavorite && <span className="badge">Favorito</span>}
          {creator.hasDonated && <span className="badge success">Desbloqueado</span>}
        </div>
        <Link className="button small" to={`/creators/${creator.creatorId}`}>Ver perfil</Link>
      </div>
    </article>
  );
}

export default function Creators() {
  const [publicName, setPublicName] = useState("");
  const [creators, setCreators] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const query = publicName ? `?publicName=${encodeURIComponent(publicName)}` : "";
      const { data } = await api.get(`/creators${query}`);
      setCreators(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = (event) => {
    event.preventDefault();
    load();
  };

  return (
    <section>
      <div className="section-header">
        <div>
          <p className="eyebrow">Explorar</p>
          <h1>Creadores</h1>
        </div>
        <form className="search-box" onSubmit={submit}>
          <input placeholder="Buscar por nombre público" value={publicName} onChange={(e) => setPublicName(e.target.value)} />
          <button className="button small">Buscar</button>
        </form>
      </div>
      <ErrorMessage message={error} />
      {loading && <p>Cargando...</p>}
      {!loading && creators.length === 0 && <EmptyState>No hay creadores para mostrar.</EmptyState>}
      <div className="grid cards-grid">
        {creators.map((creator) => <CreatorCard key={creator.creatorId} creator={creator} />)}
      </div>
    </section>
  );
}
