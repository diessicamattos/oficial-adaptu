import { useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { db } from "./firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

import gustoAvatar from "./assets/logo-gusto.jpg";
import brunaAvatar from "./assets/proprietaria.jpg";
import andreiaAvatar from "./assets/andreia.jpg";

export default function AdaptUWebsite() {
  // ---- estado do formulário + handlers ----
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setOk(false);
    setErr("");
    try {
      await addDoc(collection(db, "contacts"), {
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        message: form.message,
        status: "new",
        source: "website",
        createdAt: serverTimestamp(),
      });
      setOk(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Firebase error:", error);
      setErr(error?.message || "Erro ao enviar.");
    } finally {
      setLoading(false);
    }
  };

  // ---- estado do menu mobile ----
  const [menuOpen, setMenuOpen] = useState(false);

  // ---- depoimentos ----
  const testimonials = [
    {
      name: "Gusto Pizzaria",
      role: "Cardápio digital e sistema de pedidos",
      text:
        "Gratidão pelo comprometimento em transformar nossas idéias em realidade. O sistema ficou além das nossas expectativas, ficou top facilitou meu dia a dia mil vezes mais.",
      rating: 5,
      avatar: gustoAvatar,
      instagram: "https://www.instagram.com/gustopizzeria_delivery?igsh=YW5yOHJqMWcyNXZ4",
      handle: "@gustopizzeria_delivery",
    },
    {
      name: "Bruna Lopes",
      role: "Sistema de agendamento online",
      text:
        "Eu estou amando o app! Obrigada @adaptucustom por me ajudar a entregar profissionalismo e praticidade ao mesmo tempo para minhas clientes.",
      rating: 5,
      avatar: brunaAvatar,
      instagram: "https://www.instagram.com/nailsbybrunalopes?igsh=NXJncnhvYTRzeXhw",
      handle: "@nailsbybrunalopes",
    },
    {
      name: "Andréia Mattos",
      role: "Catálogo de pijamas",
      text:
        "Gratidão imensa à equipe da AdaptU pelo carinho e dedicação em desenvolver meu catálogo digital! Agora posso mostrar meus pijamas de confecção própria de uma forma moderna e prática. 🚀💖",
      rating: 5,
      avatar: andreiaAvatar,
      instagram: "https://www.instagram.com/andreiaa_mattos_?igsh=MXVrN3djMnVlNGMzeA==",
      handle: "@andreiaa_mattos_",
    },
  ];

  // ---- UI ----
  return (
    <div className="min-h-screen font-sans">
      {/* Header com menu hambúrguer (responsivo) */}
      <header className="absolute inset-x-0 top-0 z-50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold">AdaptU</h1>

          {/* NAV DESKTOP */}
          <nav className="hidden md:flex items-center gap-2">
            <a
              href="#inicio"
              className="relative inline-block px-4 py-2 rounded-full text-white/90 hover:text-white transition-all duration-200 hover:bg-white/15 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 after:absolute after:left-3 after:right-3 after:-bottom-1 after:h-0.5 after:bg-white/90 after:content-[''] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Início
            </a>
            <a
              href="#servicos"
              className="relative inline-block px-4 py-2 rounded-full text-white/90 hover:text-white transition-all duration-200 hover:bg-white/15 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 after:absolute after:left-3 after:right-3 after:-bottom-1 after:h-0.5 after:bg-white/90 after:content-[''] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Serviços
            </a>
            <a
              href="#depoimentos"
              className="relative inline-block px-4 py-2 rounded-full text-white/90 hover:text-white transition-all duration-200 hover:bg-white/15 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 after:absolute after:left-3 after:right-3 after:-bottom-1 after:h-0.5 after:bg-white/90 after:content-[''] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Depoimentos
            </a>
            <a
              href="#contato"
              className="relative inline-block px-4 py-2 rounded-full text-white/90 hover:text-white transition-all duration-200 hover:bg-white/15 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 after:absolute after:left-3 after:right-3 after:-bottom-1 after:h-0.5 after:bg-white/90 after:content-[''] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Contato
            </a>
          </nav>

          {/* BOTÃO HAMBÚRGUER (MOBILE) */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 transition backdrop-blur border border-white/20"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" className="w-6 h-6 text-white">
              {menuOpen ? (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* MENU MOBILE – dropdown */}
        <div
          className={`md:hidden px-4 sm:px-6 transition-all duration-200 ${
            menuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
          }`}
        >
          <div className="mx-auto max-w-7xl rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 shadow-lg">
            {[
              { href: "#inicio", label: "Início" },
              { href: "#servicos", label: "Serviços" },
              { href: "#depoimentos", label: "Depoimentos" },
              { href: "#contato", label: "Contato" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block w-full px-4 py-3 rounded-xl text-white/90 hover:bg.white/20 hover:bg-white/20 hover:text-white transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section com topo ondulado */}
      <section id="inicio" className="relative text-center">
        <div className="relative bg-gradient-to-tr from-orange-400 via-pink-500 to-purple-700 text-white pb-32 pt-40">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Serviços sob medida <br /> soluções sem limites
          </h2>
        </div>

        {/* Onda inferior suave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-24"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
          >
            <path
              d="M321.39,56.44C181.43,74,62.86,103.48,0,120H1200V0C1132.19,20.19,977.54,55.27,814.28,73.53,648.41,92.3,463.66,39.73,321.39,56.44Z"
              fill="#fff"
            />
          </svg>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 px-6 bg-white text-gray-900">
        <h3 className="text-3xl font-bold text-center mb-12">Nossos Serviços</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card>
            <CardContent className="text-center">
              <p className="text-5xl mb-4">📱</p>
              <h4 className="text-xl font-semibold mb-2">Cardápios Online</h4>
              <p>Modernize a forma como apresenta seus produtos.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <p className="text-5xl mb-4">🛒</p>
              <h4 className="text-xl font-semibold mb-2">Catálogos Digitais</h4>
              <p>Praticidade e controle na gestão de pedidos.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <p className="text-5xl mb-4">📅</p>
              <h4 className="text-xl font-semibold mb-2">Sistema de agendamento</h4>
              <p>Organize seus horários de forma inteligente.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 px-6 bg-purple-800/30">
        <h3 className="text-3xl font-bold text-center mb-12">O que dizem nossos clientes</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="relative bg-white text-gray-900 shadow-md rounded-2xl overflow-visible"
            >
              {/* Avatar “flutuando” */}
              <div className="absolute -top-8 left-6">
                <img
                  src={t.avatar}
                  alt={`Foto de ${t.name}`}
                  className="h-16 w-16 rounded-full object-cover ring-4 ring-white shadow-lg"
                />
              </div>

              <CardContent className="pt-10">
                {/* Estrelas */}
                <div className="text-yellow-400 mb-2" aria-label={`${t.rating} de 5 estrelas`}>
                  <span className="text-lg">
                    {"★".repeat(t.rating)}
                    {"☆".repeat(5 - t.rating)}
                  </span>
                </div>

                <p className="text-sky-600 font-semibold mb-1">Depoimento</p>
                <p className="italic text-gray-700 mb-4">“{t.text}”</p>
                <p className="font-semibold">— {t.name}, {t.role}</p>

                {/* Botão Instagram */}
                <div className="mt-6">
                  <a
                    href={t.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-5 py-2.5 rounded-full shadow-md transition"
                    aria-label={`Abrir Instagram de ${t.name}`}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                      <path d="M7 4h10a5 5 0 015 5v6a5 5 0 01-5 5H7a5 5 0 01-5-5V9a5 5 0 015-5zm0 2a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V9a3 3 0 00-3-3H7zm5 2.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM18 7.75a1 1 0 110 2 1 1 0 010-2z" />
                    </svg>
                    <span>{t.handle || "Instagram"}</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contato (envia para Firestore) */}
      <section id="contato" className="py-20 px-6 bg-white text-gray-900">
        <h3 className="text-3xl font-bold text-center mb-12">Entre em Contato</h3>

        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto grid gap-6">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nome"
            className="p-4 border rounded-xl w-full"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="E-mail"
            className="p-4 border rounded-xl w-full"
            required
          />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Telefone"
            className="p-4 border rounded-xl w-full"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Mensagem"
            rows={5}
            className="p-4 border rounded-xl w-full"
            required
          />
          <Button
            type="submit"
            disabled={loading}
            className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold py-4 rounded-2xl"
          >
            {loading ? "Enviando..." : "Enviar"}
          </Button>

          {ok && <p className="text-green-600 text-center">Mensagem enviada com sucesso! ✅</p>}
          {err && <p className="text-red-600 text-center">Erro: {err}</p>}
        </form>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-purple-900 text-center text-gray-200">
        <p className="font-bold text-lg">AdaptU</p>
        <p className="mt-2">Tecnologia que se adapta ao seu negócio.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
