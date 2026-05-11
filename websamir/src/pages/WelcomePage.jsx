import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Lottie from "lottie-react";
import logo from "../assets/mathematique_1.png";
import imgbackg2 from "../assets/Math-Background-for-PPT.jpg";
import facebookLottie from "../shared/lottie/Facebook.json";
import youtubeLottie from "../shared/lottie/Youtube.json";
import superprofLottie from "../shared/lottie/Book.json";
import professorPhoto from "../assets/samirmkastim.jpg"; 
import courspartLottie from "../shared/lottie/Knowledge, Idea, Power, Books, Creativity, Learning Animation icon..json";
import hat from "../shared/lottie/Graduation Hat.json"
import Navbar from '../shared/Navbar';
import livrecover from "../assets/livre_cover.jpg"; 

import { motion } from "framer-motion";
import { useState } from "react";

function WelcomePage() {
  const navigate = useNavigate();
const [lyceeModalOpen, setLyceeModalOpen] = useState(false);
const [livreModalOpen, setLivreModalOpen] = useState(false);
  return (
    <>
      <Helmet>
        {/* Page Title */}
        <title>Madhkour Académie - Plateforme Officielle</title>

        {/* SEO Meta Tags */}
        <meta
          name="description"
          content="Bienvenue sur la plateforme officielle de l’Académie Samir Madhkour. Retrouvez des cours, exercices, devoirs et ressources en mathématiques pour toutes les classes du collège et du lycée en Tunisie."
        />
        <meta
          name="keywords"
          content="Madhkour Académie, Mathématiques Tunisie, Samir Madhkour, Exercices corrigés, Devoirs, Séries, Livres, Cours en ligne, Collège, Lycée"
        />
        <meta name="author" content="Samir Madhkour" />

        {/* Open Graph (Facebook / LinkedIn) */}
        <meta property="og:title" content="Madhkour Académie - Plateforme Officielle" />
        <meta
          property="og:description"
          content="Accédez à des ressources exclusives en mathématiques : séries d’exercices, devoirs et cours par Samir Madhkour."
        />
        <meta property="og:image" content={logo} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://madhkour-academie.tn" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Madhkour Académie - Plateforme Officielle" />
        <meta
          name="twitter:description"
          content="Cours, exercices et devoirs de mathématiques pour toutes les classes en Tunisie."
        />
        <meta name="twitter:image" content={logo} />
      </Helmet>


      <div className="fixed top-0 left-0 w-full z-10">
        <Navbar />
      </div>
<div
  className="min-h-[94.6vh] w-full flex flex-col justify-center items-center px-4 py-10 md:py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${imgbackg2})`,
  }}
>
        <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-8 md:gap-16">
          {/* Glass content box */}
          <div className="flex flex-col md:flex-row items-center bg-white bg-opacity-80 backdrop-blur-lg shadow-lg rounded-xl p-6 md:p-10 w-full">

            {/* Hat Lottie with rotation */}
            <div className="w-24 h-24 md:w-32 md:h-32">

              <Lottie animationData={hat} loop={true} />

            </div>

            {/* Left side: Texts */}
            <div className="flex-1 pr-0 md:pr-8 text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
                Madhkour Académie
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-medium text-blue-800">
                <span className="text-blue-900 font-bold">Bienvenue</span> sur la plateforme officielle du professeur <span className=" font-bold text-black" > Samir Madhkour </span>.
                Retrouvez ici une collection complète de séries d'exercices rédigées
                par le professeur, ainsi que des livres de{" "}
                <span className="text-yellow-400 font-bold">mathématiques</span> disponibles à la vente. Découvrez tout le contenu dès maintenant !
              </p>
            </div>

            {/* Right side: Logo */}
            <div className="flex-shrink-0 w-[150px] md:w-[250px] mt-6 md:mt-0">
              <img src={logo} alt="Logo de Madhkour Académie" className="w-full" />
            </div>
          </div>
        </div>

        {/* ===== SECTION QUI EST MADHKOUR SAMIR ===== */}
        <motion.div
          className="w-full max-w-5xl mx-auto px-4 mt-20"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="bg-white bg-opacity-90 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row">

              {/* Left: Text content */}
              <div className="flex-1 p-8 md:p-12">
                {/* Header badge */}
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
                  À propos
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Qui est <span className="text-blue-600">Madhkour Samir</span> ?
                </h2>

                {/* Decorative underline */}
                <div className="w-16 h-1 bg-blue-500 rounded-full mb-6" />

                {/* Stats row */}
                <div className="flex flex-wrap gap-6 mb-6">
                  <div className="flex flex-col">
                    <span className="text-3xl font-extrabold text-blue-600">27+</span>
                    <span className="text-xs text-gray-500 font-medium">ans d'expérience</span>
                  </div>
                  <div className="w-px bg-gray-200 self-stretch" />
                  <div className="flex flex-col">
                    <span className="text-3xl font-extrabold text-green-600">FST</span>
                    <span className="text-xs text-gray-500 font-medium">Faculté des Sciences de Tunis</span>
                  </div>
                  <div className="w-px bg-gray-200 self-stretch" />
                  <div className="flex flex-col">
                    <span className="text-3xl font-extrabold text-purple-600">1ère</span>
                    <span className="text-xs text-gray-500 font-medium">& Terminale · Bac</span>
                  </div>
                </div>

                <p className="text-gray-600 text-base leading-relaxed mb-4">
                  Avec plus de <span className="font-bold text-gray-800">27 ans d'expérience</span> dans l'enseignement des mathématiques et diplômé de la{" "}
                  <span className="font-bold text-gray-800">Faculté des Sciences de Tunis</span>, j'accompagne les élèves de 1ère et Terminale dans leur préparation au Baccalauréat grâce à une méthode claire, structurée et adaptée à chaque niveau.
                </p>

                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  Mon approche repose sur l'<span className="font-semibold text-blue-700">explication simple des concepts</span>, des exercices ciblés et un suivi personnalisé afin d'aider chaque élève à gagner en confiance, améliorer ses résultats et réussir ses examens dans les meilleures conditions.
                </p>

                {/* CTA */}
                <button
                  onClick={() => window.open('https://wa.me/21656103009', '_blank')}
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm text-sm"
                >
                  <span>💬</span> Contactez-moi sur WhatsApp
                </button>
              </div>

              {/* Right: Photo placeholder */}
              <div className="flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 md:w-96 p-10 md:p-6">
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-white shadow-2xl">

                  <img
                    src={professorPhoto}
                    alt="Samir Madhkour"
                    className="w-full h-full object-cover"
                  />

                </div>
              </div>

            </div>
          </div>
        </motion.div>
{/* ===== SECTION MES COURS ===== */}
<div className="w-full max-w-5xl mx-auto px-4 mt-20">
  <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
    Mes cours
  </h2>
  <p className="text-center text-gray-500 mb-10">Des niveaux adaptés pour chaque parcours scolaire et universitaire</p>

  {/* Modal Lycée */}
  {lyceeModalOpen && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setLyceeModalOpen(false)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />

      {/* Modal Card */}
      <motion.div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto z-10 p-8"
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setLyceeModalOpen(false)}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-lg transition-colors"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-4xl">📗</span>
          <div>
            <h3 className="text-2xl font-extrabold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
              Lycée
            </h3>
            <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Bac toutes sections</span>
          </div>
        </div>

        <div className="w-12 h-1 bg-green-500 rounded-full mb-6" />

        {/* Sections grid */}
        <div className="space-y-5">

          {/* 1ère année */}
          <div className="border border-gray-100 rounded-2xl p-5 bg-blue-50">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-extrabold">1</span>
              1ère année secondaire
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {["Tronc commun", "Sciences", "Lettres", "Économie & Gestion"].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-blue-700">
                  <span className="text-blue-400">›</span> {s}
                </div>
              ))}
            </div>
          </div>

          {/* 2ème année / Terminale Tunisie */}
          <div className="border border-gray-100 rounded-2xl p-5 bg-green-50">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-200 text-green-800 rounded-full flex items-center justify-center text-xs font-extrabold">2</span>
              Terminale — Bac Tunisien
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Mathématiques 🔢",
                "Sciences Expérimentales 🔬",
                "Sciences Techniques ⚙️",
                "Informatique 💻",
                "Économie & Gestion 📊",
                "Lettres 📝",
                "Sport 🏃",
              ].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-green-700">
                  <span className="text-green-400">›</span> {s}
                </div>
              ))}
            </div>
          </div>

          {/* Bac Étranger */}
          <div className="border border-gray-100 rounded-2xl p-5 bg-purple-50">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-purple-200 text-purple-800 rounded-full flex items-center justify-center text-xs font-extrabold">🌍</span>
              Bac Étranger
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Bac Français (France) 🇫🇷",
                "Bac International IB 🌐",
                "IGCSE / A-Level 🇬🇧",
                "Bac Algérien 🇩🇿",
                "Bac Marocain 🇲🇦",
                "Autres systèmes 📚",
              ].map(s => (
                <div key={s} className="flex items-center gap-2 text-sm text-purple-700">
                  <span className="text-purple-400">›</span> {s}
                </div>
              ))}
            </div>
          </div>

          {/* Matières enseignées */}
          <div className="border border-gray-100 rounded-2xl p-5 bg-yellow-50">
            <h4 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📐</span> Matières enseignées
            </h4>
            <div className="flex flex-wrap gap-2">
              {["Analyse", "Algèbre", "Probabilités", "Géométrie", "Suites numériques", "Intégration", "Complexes", "Statistiques"].map(m => (
                <span key={m} className="bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded-full">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => window.open('https://wa.me/21656103009', '_blank')}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
          >
            💬 Réserver une séance WhatsApp
          </button>
          <button
            onClick={() => setLyceeModalOpen(false)}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-sm transition-colors"
          >
            Fermer
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}

  {/* Modal Livre */}
{livreModalOpen && (
  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center px-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={() => setLivreModalOpen(false)}
  >
    <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />

    <motion.div
      className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 p-8"
      initial={{ scale: 0.85, opacity: 0, y: 40 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.85, opacity: 0, y: 40 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onClick={e => e.stopPropagation()}
    >
      {/* Close */}
      <button
        onClick={() => setLivreModalOpen(false)}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-lg transition-colors"
      >
        ✕
      </button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl">📚</span>
        <div>
          <h3 className="text-2xl font-extrabold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
            Mon Livre — Bac 2026
          </h3>
          <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full font-medium">
            Résumés complets · Mathématiques
          </span>
        </div>
      </div>
      <div className="w-12 h-1 bg-yellow-400 rounded-full mb-6" />

      {/* Book cover + description */}
      <div className="flex flex-col sm:flex-row gap-6 mb-6">

        {/* Cover image placeholder */}
        <div className="flex-shrink-0 flex flex-col items-center gap-2">
          <div className="w-40 h-52 rounded-2xl overflow-hidden border-4 border-yellow-200 shadow-lg bg-gradient-to-br from-yellow-100 to-yellow-300 flex flex-col items-center justify-center">
            {/* Remplacez ce bloc par : <img src={livrecover} alt="Couverture du livre" className="w-full h-full object-cover" /> */}
            <span className="text-5xl mb-2">📖</span>
            <span className="text-yellow-800 font-bold text-xs text-center px-2">Couverture du livre</span>
            <img src={livrecover} alt="Couverture du livre Bac 2026" className="w-full h-full object-cover" />
          </div>
          <span className="text-xs text-gray-400 italic">Edition 2026</span>
        </div>

        {/* Description */}
        <div className="flex-1">
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Un livre conçu spécialement pour les élèves de <span className="font-bold text-gray-800">Terminale Bac 2026</span>, contenant tous les résumés de cours nécessaires, organisés par chapitre et adaptés à chaque section.
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">📐 Bac Mathématiques</span>
            <span className="bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">⚙️ Bac Technique</span>
            <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">🔬 Bac Sciences</span>
            <span className="bg-purple-50 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">📝 Bac Lettres</span>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
            <span className="text-sm text-gray-500 font-medium">Disponible à la commande</span>
            <span className="text-xl font-extrabold text-gray-800">Sur demande</span>
          </div>
        </div>
      </div>

      {/* Contents */}
      <div className="space-y-4">

        <div className="border border-blue-100 rounded-2xl p-4 bg-blue-50">
          <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
            <span className="w-7 h-7 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-extrabold">M</span>
            Bac Mathématiques
          </h4>
          <div className="flex flex-wrap gap-2">
            {["Suites numériques", "Fonctions", "Intégration", "Nombres complexes", "Probabilités", "Dénombrement", "Géométrie dans l'espace", "Algèbre linéaire"].map(c => (
              <span key={c} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-lg">{c}</span>
            ))}
          </div>
        </div>

        <div className="border border-orange-100 rounded-2xl p-4 bg-orange-50">
          <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
            <span className="w-7 h-7 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-extrabold">T</span>
            Bac Technique
          </h4>
          <div className="flex flex-wrap gap-2">
            {["Suites", "Fonctions", "Statistiques", "Probabilités", "Trigonométrie", "Géométrie analytique"].map(c => (
              <span key={c} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-lg">{c}</span>
            ))}
          </div>
        </div>

        <div className="border border-green-100 rounded-2xl p-4 bg-green-50">
          <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
            <span className="w-7 h-7 bg-green-200 text-green-800 rounded-full flex items-center justify-center text-xs font-extrabold">S</span>
            Bac Sciences & Lettres
          </h4>
          <div className="flex flex-wrap gap-2">
            {["Suites numériques", "Fonctions", "Primitives", "Probabilités", "Statistiques", "Géométrie"].map(c => (
              <span key={c} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-lg">{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => window.open('https://wa.me/21656103009', '_blank')}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
        >
          💬 Commander via WhatsApp
        </button>
        <button
          onClick={() => setLivreModalOpen(false)}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-sm transition-colors"
        >
          Fermer
        </button>
      </div>
    </motion.div>
  </motion.div>
)}

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
  {[
    { icon: "📘", title: "Collège", badge: "Soutien scolaire", items: ["Soutien scolaire", "Exercices corrigés", "Préparation devoirs"] },
    { icon: "📗", title: "Lycée", badge: "Bac toutes sections", items: ["Bac toutes sections", "Analyse", "Algèbre", "Probabilités"], clickable: "lycee" },
    { icon: "🎓", title: "Université", badge: "Niveau supérieur", items: ["Calcul", "Statistiques", "Algèbre linéaire"] },
    { icon: "💻", title: "Cours en ligne", badge: "100% en ligne", items: ["Zoom / Google Meet", "Sessions individuelles", "Enregistrement disponible"] },
    { icon: "📚", title: "Mon Livre", badge: "Bac 2026", items: ["Bac Mathématiques", "Bac Technique", "Bac Sciences & Lettres"], clickable: "livre", highlight: true },
  ].map(({ icon, title, badge, items, clickable, highlight }) => (
    <div
      key={title}
      onClick={() => {
        if (clickable === "lycee") setLyceeModalOpen(true);
        if (clickable === "livre") setLivreModalOpen(true);
      }}
      className={`bg-white bg-opacity-90 border rounded-2xl p-5 shadow-sm transition-all
        ${clickable ? "cursor-pointer hover:shadow-md hover:scale-105" : ""}
        ${highlight ? "border-yellow-300 bg-yellow-50 bg-opacity-90 hover:border-yellow-500" : "border-gray-200 hover:border-green-400"}
      `}
    >
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="font-semibold text-gray-800">{title}</p>
          <span className={`text-xs px-2 py-0.5 rounded-full ${highlight ? "bg-yellow-100 text-yellow-700" : "bg-blue-50 text-blue-700"}`}>
            {badge}
          </span>
        </div>
        {clickable && <span className={`ml-auto text-xs font-medium ${highlight ? "text-yellow-500" : "text-green-500"}`}>Voir →</span>}
      </div>
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-gray-400">›</span> {item}
          </li>
        ))}
      </ul>
      {clickable && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className={`text-xs font-medium ${highlight ? "text-yellow-600" : "text-green-600"}`}>
            {highlight ? "🖱 Cliquez pour voir le contenu" : "🖱 Cliquez pour voir toutes les sections"}
          </span>
        </div>
      )}
    </div>
  ))}
</div>

          {/* Pourquoi travailler avec moi */}
          <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl border border-gray-200 p-8 mb-12">
            <h3 className="text-2xl font-extrabold text-center text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Pourquoi travailler avec moi ?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Méthodes simples et efficaces",
                "Suivi personnalisé",
                "Explications adaptées au niveau de chaque étudiant",
                "Exercices pratiques",
                "Disponibilité flexible",
                "Cours 100% en ligne",
              ].map(item => (
                <div key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs flex-shrink-0">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Tarifs */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Tarifs & packs
          </h2>
          <p className="text-center text-gray-500 mb-8">Des formules flexibles pour s'adapter à votre rythme</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
            {[
              { icon: "⚡", title: "Séance individuelle", desc: "Idéal pour un besoin ponctuel", duration: "1 heure", price: "30 DT", unit: "/ séance", featured: false, color: "amber" },
              { icon: "📦", title: "Pack 5 séances", desc: "Progression régulière et continue", duration: "5 heures", price: "130 DT", unit: "/ pack", featured: true, color: "blue" },
              { icon: "🏆", title: "Préparation examen", desc: "Pour aborder le bac sereinement", duration: "10 heures", price: "250 DT", unit: "/ pack", featured: false, color: "teal" },
            ].map(({ icon, title, desc, duration, price, unit, featured }) => (
              <div key={title} className={`bg-white bg-opacity-90 rounded-2xl p-6 flex flex-col gap-4 shadow-sm transition-shadow hover:shadow-md ${featured ? "border-2 border-blue-500" : "border border-gray-200"}`}>
                {featured && <span className="text-xs bg-blue-50 text-blue-700 font-medium px-3 py-1 rounded-full w-fit">⭐ Meilleure offre</span>}
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{icon}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{title}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">⏱ {duration}</span>
                  <span className="text-xl font-bold text-gray-800">{price} <span className="text-sm font-normal text-gray-400">{unit}</span></span>
                </div>
                <button
                  onClick={() => window.open('https://wa.me/21656103009', '_blank')}
                  className={`w-full py-2 rounded-xl text-sm font-medium transition-colors ${featured ? "bg-blue-50 text-blue-700 hover:bg-blue-100" : "bg-gray-50 text-gray-700 hover:bg-gray-100"}`}>
                  Réserver →
                </button>
              </div>
            ))}
          </div>
        </div>


        {/* Social links section */}
        <motion.div
          className="flex flex-col items-center mt-40"
          initial={{ opacity: 0, y: 50 }} // Start hidden + pushed down
          whileInView={{ opacity: 1, y: 0 }} // Animate when visible
          viewport={{ once: true, amount: 0.2 }} // Trigger only once, when 20% is in view
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Small paragraph */}
          <p className="text-gray-800 text-3xl font-bold mb-4 text-center md:text-left">
            Des <span className="text-red-600">liens 🔗utiles</span> pour la
            communication et le <span className="text-green-600">contact direct 📬</span>
          </p>

          <div id="liens-utiles" className="flex flex-col items-center mt-6 w-full max-w-4xl bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-10">
            {/* Heading */}
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-4">
              Vous pouvez me trouver ici 🌐✨ :
            </h2>

            {/* Social icons */}
            <div className="flex flex-wrap justify-center gap-12 md:gap-16">
              <a href="https://www.facebook.com/profile.php?id=61578962894759&locale=fr_FR" target="_blank" rel="noreferrer" className="flex flex-col items-center group">
                <Lottie animationData={facebookLottie} loop={true} className="w-24 h-24 md:w-28 md:h-28 transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-3 font-semibold text-lg md:text-xl text-blue-600">Facebook</span>
              </a>

              <a href="https://youtube.com/playlist?list=PLGYLg3LXccIXOGecGb4rqqXnqKE5vSaPU&si=0Lj2nQaMpqOWVcQJ" target="_blank" rel="noreferrer" className="flex flex-col items-center group">
                <Lottie animationData={youtubeLottie} loop={true} className="w-24 h-24 md:w-28 md:h-28 transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-3 font-semibold text-lg md:text-xl text-red-600">YouTube</span>
              </a>

              <a href="https://www.superprof.fr/ir/37965487-e1498d?fbclid=IwY2xjawMqgFNleHRuA2FlbQIxMABicmlkETFFbE1Da1FJQmhQTVh0SW5UAR552PCYGZyT0AL6letOggS0D6YTJpT-8LqqDZ_jS58BHCA3Th6QVnhMTi-VAw_aem_4wcW5tUKoU6bsplhT-z9DQ" target="_blank" rel="noreferrer" className="flex flex-col items-center group">
                <Lottie animationData={superprofLottie} loop={true} className="w-24 h-24 md:w-28 md:h-28 transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-3 font-semibold text-lg md:text-xl text-orange-500">Superprof</span>
              </a>

              <a href="https://tn.professeurparticulier.com/256647-annonce-professeur-maitrise-en-mathematiques-27-ans-d-experience-cours-particuliers-pour-eleves-de-1ere-et-terminale-preparation-bac-a-manouba-2086-en-mathematiques.html?fbclid=IwY2xjawMqgDRleHRuA2FlbQIxMABicmlkETFFbE1Da1FJQmhQTVh0SW5UAR46lYjjtU18iN0D4zdPQ3K3RCKNQwZm_GtCF9ynnvhflh2S_j1vdavMuFsKvg_aem_aQoiuf734pQK3Ti_aQf27g" target="_blank" rel="noreferrer" className="flex flex-col items-center group">
                <Lottie animationData={courspartLottie} loop={true} className="w-24 h-24 md:w-28 md:h-28 transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-3 font-semibold text-lg md:text-xl text-black">CoursPart</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </>
  );
}

export default WelcomePage;
