import { useState } from "react";
import { db } from "../firebase/config"; // ajuste o caminho se seu config estiver em outro lugar
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { Button } from "./ui/button";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  const handleChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setOk(false);
    setErr("");

    try {
      await addDoc(collection(db, "contacts"), {
        ...form,
        createdAt: Timestamp.now(),
      });
      setOk(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Firebase error:", error);
      setErr(error.message || "Erro ao enviar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contato" className="py-20 px-6 bg-white text-gray-900">
      <h3 className="text-3xl font-bold text-center mb-12">Entre em Contato</h3>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto grid gap-6">
        <input
          type="text" name="name" value={form.name} onChange={handleChange}
          placeholder="Nome" className="p-4 border rounded-xl w-full" required
        />
        <input
          type="email" name="email" value={form.email} onChange={handleChange}
          placeholder="E-mail" className="p-4 border rounded-xl w-full" required
        />
        <input
          type="tel" name="phone" value={form.phone} onChange={handleChange}
          placeholder="Telefone" className="p-4 border rounded-xl w-full"
        />
        <textarea
          name="message" value={form.message} onChange={handleChange}
          placeholder="Mensagem" rows={5} className="p-4 border rounded-xl w-full" required
        />
        <Button
          type="submit" disabled={loading}
          className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold py-4 rounded-2xl"
        >
          {loading ? "Enviando..." : "Enviar"}
        </Button>

        {ok && <p className="text-green-600 text-center">Mensagem enviada com sucesso! ✅</p>}
        {err && <p className="text-red-600 text-center">Erro: {err}</p>}
      </form>
    </section>
  );
}
