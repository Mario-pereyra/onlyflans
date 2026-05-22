import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { ErrorMessage } from "../components/Status.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "FOLLOWER" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register(form);
      navigate(user.role === "CREATOR" ? "/creator/dashboard" : "/follower/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card card">
      <h1>Crear cuenta</h1>
      <ErrorMessage message={error} />
      <form onSubmit={submit} className="form-grid">
        <label>Nombre<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} minLength={2} required /></label>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        <label>Contraseña<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={8} required /></label>
        <label>Rol
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="FOLLOWER">Seguidor</option>
            <option value="CREATOR">Creador</option>
          </select>
        </label>
        <button className="button" disabled={loading}>{loading ? "Creando..." : "Crear cuenta"}</button>
      </form>
    </section>
  );
}
