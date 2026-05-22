import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api.js";
import { useAuth } from "../state/AuthContext.jsx";
import { EmptyState, ErrorMessage, SuccessMessage } from "../components/Status.jsx";

export default function CreatorPublicProfile() {
  const { creatorId } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [creator, setCreator] = useState(null);
  const [posts, setPosts] = useState([]);
  const [flans, setFlans] = useState(1);
  const [comments, setComments] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    setError("");
    try {
      const { data } = await api.get(`/creators/${creatorId}`);
      setCreator(data);
      if (user?.role === "FOLLOWER" && data.hasDonated) {
        const postsRes = await api.get(`/creators/${creatorId}/posts`);
        setPosts(postsRes.data.data || []);
      } else {
        setPosts([]);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { load(); }, [creatorId, user?.role]);

  const toggleFavorite = async () => {
    setError(""); setSuccess("");
    try {
      if (creator.isFavorite) {
        await api.delete(`/favorites/${creatorId}`);
        setSuccess("Creador quitado de favoritos.");
      } else {
        await api.post(`/favorites/${creatorId}`);
        setSuccess("Creador agregado a favoritos.");
      }
      await load();
    } catch (err) { setError(err.message); }
  };

  const donate = async (event) => {
    event.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.post("/donations", { creatorId, flanQuantity: Number(flans) });
      setSuccess("Donación registrada. Ya tienes acceso a sus publicaciones.");
      await load();
    } catch (err) { setError(err.message); }
  };

  const comment = async (postId) => {
    setError(""); setSuccess("");
    try {
      await api.post(`/posts/${postId}/comments`, { content: comments[postId] || "" });
      setComments({ ...comments, [postId]: "" });
      setSuccess("Comentario enviado. Solo el creador podrá verlo.");
    } catch (err) { setError(err.message); }
  };

  if (!creator) return <section><ErrorMessage message={error} /><p>Cargando perfil...</p></section>;

  return (
    <section>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />
      <article className="profile card">
        {creator.bannerImageUrl && <img className="profile-banner" src={creator.bannerImageUrl} alt="Banner" />}
        <div className="profile-content">
          {creator.profileImageUrl && <img className="avatar large" src={creator.profileImageUrl} alt={creator.publicName} />}
          <h1>{creator.publicName}</h1>
          <p>{creator.bio || "Sin biografía."}</p>
          {creator.goal ? (
            <div className="goal-box"><strong>{creator.goal.title}</strong><p>{creator.goal.description}</p></div>
          ) : <p className="muted">Este creador todavía no definió una meta.</p>}
          <div className="badge-row">
            {creator.isFavorite && <span className="badge">Favorito</span>}
            {creator.hasDonated && <span className="badge success">Publicaciones desbloqueadas</span>}
          </div>
        </div>
      </article>

      {user?.role === "FOLLOWER" ? (
        <div className="two-column">
          <div className="card">
            <h2>Apoyar con flanes</h2>
            <p>Equivalente: <strong>Bs. {Number(flans || 0) * 10}</strong></p>
            <form className="inline-form" onSubmit={donate}>
              <input type="number" min="1" value={flans} onChange={(e) => setFlans(e.target.value)} />
              <button className="button">Donar</button>
            </form>
          </div>
          <div className="card">
            <h2>Favorito</h2>
            <p>Marcar favorito no desbloquea publicaciones. Donar sí desbloquea acceso permanente.</p>
            <button className="button secondary" onClick={toggleFavorite}>{creator.isFavorite ? "Quitar favorito" : "Agregar favorito"}</button>
          </div>
        </div>
      ) : !isAuthenticated ? (
        <div className="card"><p>Inicia sesión como seguidor para donar, marcar favoritos y comentar.</p><Link className="button" to="/login">Entrar</Link></div>
      ) : null}

      <div className="section-header"><h2>Publicaciones</h2></div>
      {user?.role !== "FOLLOWER" && <EmptyState>Las publicaciones solo son visibles para seguidores que donaron.</EmptyState>}
      {user?.role === "FOLLOWER" && !creator.hasDonated && <EmptyState>Debes donar al menos 1 flan para ver las publicaciones.</EmptyState>}
      {creator.hasDonated && posts.length === 0 && <EmptyState>No hay publicaciones todavía.</EmptyState>}
      <div className="post-list">
        {posts.map((post) => (
          <article className="post card" key={post.postId}>
            <p>{post.text}</p>
            {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="Publicación" />}
            <time>{new Date(post.createdAt).toLocaleString()}</time>
            <div className="comment-box">
              <textarea placeholder="Comenta esta publicación" value={comments[post.postId] || ""} onChange={(e) => setComments({ ...comments, [post.postId]: e.target.value })} maxLength={500} />
              <button className="button small" onClick={() => comment(post.postId)}>Enviar comentario</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
