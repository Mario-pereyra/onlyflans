import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";
import { EmptyState, ErrorMessage } from "../components/Status.jsx";

function today() { return new Date().toISOString().slice(0, 10); }

export default function FollowerDashboard() {
  const [feed, setFeed] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState(null);
  const [filters, setFilters] = useState({ startDate: "", endDate: today(), creatorName: "" });
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const [feedRes, favRes] = await Promise.all([api.get("/feed"), api.get("/favorites")]);
      setFeed(feedRes.data.data || []);
      setFavorites(favRes.data.data || []);
    } catch (err) { setError(err.message); }
  };

  useEffect(() => { load(); }, []);

  const loadHistory = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.set("startDate", filters.startDate);
      if (filters.endDate) params.set("endDate", filters.endDate);
      if (filters.creatorName) params.set("creatorName", filters.creatorName);
      const { data } = await api.get(`/follower/donations?${params.toString()}`);
      setHistory(data);
    } catch (err) { setError(err.message); }
  };

  const removeFavorite = async (creatorId) => {
    setError("");
    try { await api.delete(`/favorites/${creatorId}`); await load(); }
    catch (err) { setError(err.message); }
  };

  return (
    <section>
      <div className="section-header">
        <div><p className="eyebrow">Seguidor</p><h1>Panel de seguidor</h1></div>
        <Link className="button" to="/creators">Buscar creadores</Link>
      </div>
      <ErrorMessage message={error} />

      <section>
        <h2>Feed desbloqueado</h2>
        {feed.length === 0 && <EmptyState>Tu feed está vacío. Dona a un creador para desbloquear sus publicaciones.</EmptyState>}
        <div className="post-list">
          {feed.map((post) => (
            <article className="post card" key={post.postId}>
              <div className="post-header"><strong>{post.creatorName}</strong><time>{new Date(post.createdAt).toLocaleString()}</time></div>
              <p>{post.text}</p>
              {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="Publicación" />}
              <Link to={`/creators/${post.creatorId}`}>Ir al perfil</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Favoritos</h2>
        {favorites.length === 0 && <EmptyState>No tienes favoritos.</EmptyState>}
        <div className="mini-list">
          {favorites.map((creator) => (
            <div className="list-row" key={creator.creatorId}>
              <div><strong>{creator.publicName}</strong><p>{creator.hasDonated ? "Desbloqueado" : "Sin donación"}</p></div>
              <div className="actions"><Link className="button small" to={`/creators/${creator.creatorId}`}>Ver</Link><button className="button danger small" onClick={() => removeFavorite(creator.creatorId)}>Quitar</button></div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Historial de donaciones</h2>
        <form className="inline-form wrap" onSubmit={loadHistory}>
          <label>Inicio<input type="date" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} /></label>
          <label>Fin<input type="date" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} /></label>
          <label>Creador<input value={filters.creatorName} onChange={(e) => setFilters({ ...filters, creatorName: e.target.value })} placeholder="Nombre público" /></label>
          <button className="button small">Consultar</button>
        </form>
        {history && <div className="report-summary"><strong>{history.meta.totalFlans} flanes</strong><span>Bs. {history.meta.totalBs}</span><span>{history.meta.donationCount} donaciones</span></div>}
        {history?.data?.map((donation) => <p key={donation.donationId} className="list-row">{donation.creatorName}: {donation.flanQuantity} flanes — Bs. {donation.amountBs}</p>)}
      </section>
    </section>
  );
}
