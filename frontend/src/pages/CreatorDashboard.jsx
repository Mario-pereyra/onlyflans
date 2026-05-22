import { useEffect, useState } from "react";
import api from "../services/api.js";
import { EmptyState, ErrorMessage, SuccessMessage } from "../components/Status.jsx";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function CreatorDashboard() {
  const [dashboard, setDashboard] = useState({ profile: null, posts: [] });
  const [profileForm, setProfileForm] = useState({ publicName: "", bio: "" });
  const [goalForm, setGoalForm] = useState({ title: "", description: "" });
  const [postText, setPostText] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [banner, setBanner] = useState(null);
  const [reportDates, setReportDates] = useState({ startDate: today(), endDate: today() });
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    setError("");
    try {
      const { data } = await api.get("/creator/dashboard");
      setDashboard(data);
      setProfileForm({ publicName: data.profile?.publicName || "", bio: data.profile?.bio || "" });
      setGoalForm({ title: data.profile?.goal?.title || "", description: data.profile?.goal?.description || "" });
    } catch (err) { setError(err.message); }
  };

  useEffect(() => { load(); }, []);

  const run = async (fn, message) => {
    setError(""); setSuccess("");
    try { await fn(); setSuccess(message); await load(); }
    catch (err) { setError(err.message); }
  };

  const saveProfile = (event) => {
    event.preventDefault();
    run(() => api.put("/creator/profile", profileForm), "Perfil actualizado.");
  };

  const uploadProfileImage = (event, type) => {
    event.preventDefault();
    const file = type === "photo" ? photo : banner;
    if (!file) return setError("Selecciona una imagen.");
    const form = new FormData();
    form.append("image", file);
    run(() => api.post(`/creator/profile/${type}`, form, { headers: { "Content-Type": "multipart/form-data" } }), "Imagen actualizada.");
  };

  const saveGoal = (event) => {
    event.preventDefault();
    run(() => api.put("/creator/goal", goalForm), "Meta guardada.");
  };

  const deleteGoal = () => run(() => api.delete("/creator/goal"), "Meta eliminada.");

  const createPost = (event) => {
    event.preventDefault();
    const form = new FormData();
    form.append("text", postText);
    if (postImage) form.append("image", postImage);
    run(async () => {
      await api.post("/creator/posts", form, { headers: { "Content-Type": "multipart/form-data" } });
      setPostText(""); setPostImage(null);
    }, "Publicación creada.");
  };

  const deletePost = (postId) => run(() => api.delete(`/creator/posts/${postId}`), "Publicación eliminada.");

  const loadReport = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const { data } = await api.get(`/creator/income-report?startDate=${reportDates.startDate}&endDate=${reportDates.endDate}`);
      setReport(data);
    } catch (err) { setError(err.message); }
  };

  return (
    <section>
      <div className="section-header"><div><p className="eyebrow">Creador</p><h1>Panel de creador</h1></div></div>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      <div className="two-column">
        <form className="card form-grid" onSubmit={saveProfile}>
          <h2>Perfil público</h2>
          <label>Nombre público<input value={profileForm.publicName} onChange={(e) => setProfileForm({ ...profileForm, publicName: e.target.value })} required /></label>
          <label>Biografía<textarea value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} maxLength={500} /></label>
          <button className="button">Guardar perfil</button>
        </form>

        <div className="card form-grid">
          <h2>Imágenes</h2>
          <form onSubmit={(e) => uploadProfileImage(e, "photo")} className="inline-form wrap">
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} />
            <button className="button small">Subir foto</button>
          </form>
          <form onSubmit={(e) => uploadProfileImage(e, "banner")} className="inline-form wrap">
            <input type="file" accept="image/*" onChange={(e) => setBanner(e.target.files[0])} />
            <button className="button small">Subir banner</button>
          </form>
        </div>
      </div>

      <div className="two-column">
        <form className="card form-grid" onSubmit={saveGoal}>
          <h2>Meta de apoyo</h2>
          <label>Título<input value={goalForm.title} onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })} minLength={3} maxLength={100} required /></label>
          <label>Descripción<textarea value={goalForm.description} onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })} minLength={10} maxLength={500} required /></label>
          <div className="actions"><button className="button">Guardar meta</button><button type="button" className="button danger" onClick={deleteGoal}>Eliminar meta</button></div>
        </form>

        <form className="card form-grid" onSubmit={createPost}>
          <h2>Nueva publicación</h2>
          <label>Texto<textarea value={postText} onChange={(e) => setPostText(e.target.value)} minLength={1} maxLength={2000} required /></label>
          <label>Imagen opcional<input type="file" accept="image/*" onChange={(e) => setPostImage(e.target.files[0])} /></label>
          <button className="button">Publicar</button>
        </form>
      </div>

      <section className="card">
        <h2>Reporte de ingresos</h2>
        <form onSubmit={loadReport} className="inline-form wrap">
          <label>Inicio<input type="date" value={reportDates.startDate} onChange={(e) => setReportDates({ ...reportDates, startDate: e.target.value })} /></label>
          <label>Fin<input type="date" value={reportDates.endDate} onChange={(e) => setReportDates({ ...reportDates, endDate: e.target.value })} /></label>
          <button className="button small">Consultar</button>
        </form>
        {report && <div className="report-summary"><strong>{report.totalFlans} flanes</strong><span>Bs. {report.totalBs}</span><span>{report.donationCount} donaciones</span></div>}
        {report?.data?.map((donation) => <p key={donation.donationId} className="list-row">{donation.followerName} donó {donation.flanQuantity} flanes — Bs. {donation.amountBs}</p>)}
      </section>

      <section>
        <h2>Mis publicaciones y comentarios</h2>
        {dashboard.posts.length === 0 && <EmptyState>No hay publicaciones todavía.</EmptyState>}
        <div className="post-list">
          {dashboard.posts.map((post) => (
            <article className="post card" key={post.postId}>
              <div className="post-header"><time>{new Date(post.createdAt).toLocaleString()}</time><button className="button danger small" onClick={() => deletePost(post.postId)}>Eliminar</button></div>
              <p>{post.text}</p>
              {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="Publicación" />}
              <h4>Comentarios recibidos</h4>
              {post.comments?.length ? post.comments.map((comment) => <p className="comment" key={comment.commentId}><strong>{comment.followerName}:</strong> {comment.content}</p>) : <p className="muted">Sin comentarios.</p>}
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
