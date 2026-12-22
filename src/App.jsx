import { useEffect, useMemo, useState } from 'react'
import './App.css'

const WHATSAPP_NUMBER = '221778428000'
const CAUTION = 30000

const PRICES = {
  simple: {
    '4 heures': 5000,
    'Demi-journée': 7500,
    'Journée': 10000,
  },
  installation: {
    '4 heures': 7500,
    'Demi-journée': 10000,
    'Journée': 15000,
  },
}

const FORMULE_LABELS = {
  simple: 'Livraison simple',
  installation: 'Livraison avec installation',
}

const DURATION_OPTIONS = ['4 heures', 'Demi-journée', 'Journée']

const initialForm = {
  nom: '',
  telephone: '',
  adresseClient: '',
  date: '',
  heure: '',
  duree: '4 heures',
  formule: 'simple',
  quartier: '',
  pointRepere: '',
  instructions: '',
  message: '',
  accepteConditions: false,
}

function formatFCFA(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

function formatDateFr(value) {
  if (!value) return '—'
  const parts = value.split('-')
  if (parts.length !== 3) return value
  const [y, m, d] = parts
  return `${d}/${m}/${y}`
}

function buildWhatsAppMessage(data, prix) {
  const acompte = Math.round(prix / 2)
  const lines = [
    'Bonjour, je souhaite effectuer une réservation de vidéoprojecteur AMEELA.',
    '',
    'INFORMATIONS DU CLIENT',
    '',
    `Nom : ${data.nom}`,
    `Téléphone : ${data.telephone}`,
    `Adresse : ${data.adresseClient}`,
    '',
    'INFORMATIONS DE LA RÉSERVATION',
    '',
    `Date : ${formatDateFr(data.date)}`,
    `Heure : ${data.heure || 'À préciser'}`,
    `Durée : ${data.duree}`,
    `Prestation : ${FORMULE_LABELS[data.formule]}`,
    '',
    'LIEU DE LIVRAISON',
    '',
    `Quartier : ${data.quartier}`,
    `Point de repère : ${data.pointRepere}`,
  ]

  if (data.instructions.trim()) {
    lines.push(`Instructions : ${data.instructions.trim()}`)
  }

  lines.push(
    '',
    'TARIFICATION',
    '',
    `Prix de location : ${formatFCFA(prix)} FCFA`,
    'Frais de livraison : À confirmer',
    `Caution remboursable : ${formatFCFA(CAUTION)} FCFA`,
    `Acompte indicatif : ${formatFCFA(acompte)} FCFA`,
  )

  if (data.message.trim()) {
    lines.push('', 'INFORMATIONS COMPLÉMENTAIRES', '', data.message.trim())
  }

  lines.push(
    '',
    'Merci de me confirmer la disponibilité du projecteur et les modalités de réservation.',
  )

  return lines.join('\n')
}

function IconProjector() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="7" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M17 10h2.5a1.5 1.5 0 0 1 0 3H17" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 17l-1.5 2M13 17l1.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function getTodayISO() {
  return new Date().toISOString().split('T')[0]
}

export default function App() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [menuOpen, setMenuOpen] = useState(false)
  const [conditionsOpen, setConditionsOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [today] = useState(getTodayISO)

  const base = import.meta.env.BASE_URL
  const images = useMemo(() => ([
    { src: `${base}images/projecteur/IMG%202.webp`, thumb: `${base}images/projecteur/IMG%202.webp`, alt: 'Vidéoprojecteur AMEELA - vue de côté', width: 500, height: 500 },
    { src: `${base}images/projecteur/IMG%203.webp`, thumb: `${base}images/projecteur/IMG%203.webp`, alt: 'Vidéoprojecteur AMEELA - vue détaillée', width: 500, height: 500 },
  ]), [base])

  const prix = useMemo(() => PRICES[form.formule][form.duree], [form.formule, form.duree])
  const acompte = Math.round(prix / 2)

  useEffect(() => {
    if (!conditionsOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setConditionsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [conditionsOpen])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setActiveImage((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setActiveImage((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, images.length])

  useEffect(() => {
    const locked = conditionsOpen || lightboxOpen
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [conditionsOpen, lightboxOpen])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  const goTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const validate = () => {
    const next = {}
    if (!form.nom.trim()) next.nom = 'Veuillez indiquer votre nom et prénom.'
    if (!form.telephone.trim()) next.telephone = 'Veuillez indiquer votre numéro WhatsApp.'
    else if (form.telephone.replace(/\D/g, '').length < 8) next.telephone = 'Numéro invalide (minimum 8 chiffres).'
    if (!form.adresseClient.trim()) next.adresseClient = 'Veuillez indiquer votre adresse ou quartier.'
    if (!form.date) next.date = 'Veuillez choisir une date.'
    if (!form.heure) next.heure = 'Veuillez indiquer une heure de début.'
    if (!form.quartier.trim()) next.quartier = 'Veuillez indiquer le quartier de livraison.'
    if (!form.pointRepere.trim()) next.pointRepere = 'Veuillez indiquer un point de repère.'
    if (!form.accepteConditions) next.accepteConditions = 'Vous devez accepter les conditions avant de continuer.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      const target = document.querySelector(`[name="${firstKey}"]`)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        setTimeout(() => target.focus({ preventScroll: true }), 350)
      }
      return
    }
    const message = buildWhatsAppMessage(form, prix)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    setNotice('Votre message est prêt. WhatsApp va s’ouvrir pour que vous puissiez le vérifier et l’envoyer.')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const openConditions = (e) => {
    e.preventDefault()
    setConditionsOpen(true)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#accueil" onClick={(e) => { e.preventDefault(); goTo('accueil') }}>
            <span className="brand-icon" aria-hidden="true"><IconProjector /></span>
            <span className="brand-name">LOCATION <span className="brand-accent">PROJECTEUR</span></span>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>

          <nav id="main-nav" className={`nav ${menuOpen ? 'open' : ''}`}>
            <a className="nav-link" href="#accueil" onClick={(e) => { e.preventDefault(); goTo('accueil') }}>Accueil</a>
            <a className="nav-link" href="#tarifs" onClick={(e) => { e.preventDefault(); goTo('tarifs') }}>Nos tarifs</a>
            <a className="nav-link" href="#reservation" onClick={(e) => { e.preventDefault(); goTo('reservation') }}>Réservation</a>
            <a className="btn btn-primary btn-nav" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp />
              <span>WhatsApp</span>
            </a>
          </nav>
        </div>
      </header>

      <section className="hero" id="accueil">
        <div className="hero-bg" aria-hidden="true">
          <span className="glow glow-a" />
          <span className="glow glow-b" />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              <span>Location à Dakar, Sénégal</span>
            </p>
            <h1 className="hero-title">
              Vivez vos présentations <span className="text-accent">en grand format !</span>
            </h1>
            <p className="hero-sub">
              Location de vidéoprojecteur <strong>AMEELA</strong> à Dakar. Idéal pour vos soutenances,
              formations, réunions et événements.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => goTo('reservation')}>Réserver maintenant</button>
              <button className="btn btn-outline" onClick={() => goTo('tarifs')}>Voir les tarifs</button>
            </div>
            <div className="hero-trust">
              <div className="trust-item"><IconPin /><span>Dakar &amp; environs</span></div>
              <div className="trust-item"><IconClock /><span>Réponse rapide</span></div>
              <div className="trust-item"><IconShield /><span>Service fiable</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="hero-badge">AMEELA</span>
                <span className="hero-badge soft">Vidéoprojecteur</span>
              </div>
              <div className="hero-illustration">
                <svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration d'un vidéoprojecteur AMEELA">
                  <defs>
                    <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#5aa2ff" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#5aa2ff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="bodyG" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f4f7fb" />
                      <stop offset="100%" stopColor="#d7e2f0" />
                    </linearGradient>
                    <filter id="shadow" x="-5%" y="-5%" width="115%" height="130%">
                      <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#000" floodOpacity="0.25" />
                    </filter>
                  </defs>
                  <g opacity="0.9">
                    <polygon points="305,130 470,60 470,260 305,190" fill="url(#beam)" />
                    <rect x="410" y="70" width="58" height="140" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(150,200,255,0.35)" strokeWidth="1.5" />
                    <text x="439" y="128" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="10" fill="#a9c8f5" textAnchor="middle">VOTRE</text>
                    <text x="439" y="145" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="10" fill="#a9c8f5" textAnchor="middle">IMAGE</text>
                    <text x="439" y="170" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="9" fill="#7fa8de" textAnchor="middle">ICI</text>
                  </g>
                  <g filter="url(#shadow)">
                    <rect x="70" y="120" width="240" height="100" rx="14" fill="url(#bodyG)" />
                    <rect x="70" y="120" width="240" height="100" rx="14" fill="none" stroke="#c5d5e8" strokeWidth="1" />
                    <ellipse cx="200" cy="170" rx="42" ry="42" fill="#1a2f4f" />
                    <ellipse cx="200" cy="170" rx="36" ry="36" fill="#243d63" />
                    <ellipse cx="200" cy="170" rx="28" ry="28" fill="#162a45" />
                    <ellipse cx="200" cy="170" rx="18" ry="18" fill="#2f7df6" opacity="0.25" />
                    <ellipse cx="200" cy="170" rx="10" ry="10" fill="#7fc0ff" opacity="0.9" />
                    <ellipse cx="206" cy="164" rx="4" ry="3" fill="#ffffff" opacity="0.7" />
                    <rect x="275" y="145" width="40" height="50" rx="6" fill="#dbe6f5" />
                    <circle cx="295" cy="160" r="5" fill="#2f7df6" opacity="0.8" />
                    <circle cx="295" cy="178" r="3" fill="#8aa3c2" />
                    <rect x="92" y="145" width="60" height="6" rx="2" fill="#b7c9de" />
                    <rect x="92" y="158" width="40" height="4" rx="2" fill="#ccd8ea" />
                    <text x="105" y="195" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#2a4060">AMEELA</text>
                    <rect x="100" y="218" width="26" height="10" rx="3" fill="#9fb2ca" />
                    <rect x="254" y="218" width="26" height="10" rx="3" fill="#9fb2ca" />
                  </g>
                </svg>
              </div>
              <p className="hero-card-note">Le vidéoprojecteur idéal pour vos événements à Dakar.</p>
            </div>
          </div>
        </div>
        <a className="scroll-hint" href="#galerie" onClick={(e) => { e.preventDefault(); goTo('galerie') }} aria-label="Défiler vers la galerie">
          <span className="scroll-mouse" aria-hidden="true"><span className="scroll-wheel" /></span>
          <span>Découvrir</span>
        </a>
      </section>

      <section className="section gallery" id="galerie">
        <div className="container">
          <div className="section-head center">
            <p className="section-label">Le vidéoprojecteur</p>
            <h2 className="section-title">Découvrez le projecteur AMEELA</h2>
            <p className="section-desc">Un appareil fiable et performant, parfait pour vos présentations, projections et moments en grand format.</p>
          </div>
          <div className="gallery-layout">
              <div className="gallery-main">
                <button
                  type="button"
                  className="gallery-main-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Agrandir la photo"
                >
                  <img
                    src={images[activeImage].src}
                    alt={images[activeImage].alt}
                    className="gallery-main-img"
                    width={images[activeImage].width}
                    height={images[activeImage].height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-zoom" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6"/><path d="m16 16 4.2 4.2M11 8v6M8 11h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  </span>
                </button>
                <span className="gallery-badge">Photo {activeImage + 1} / {images.length}</span>
              </div>
              <div className="gallery-side">
                <div className="gallery-thumbs">
                  {images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      className={`thumb ${idx === activeImage ? 'active' : ''}`}
                      onClick={() => setActiveImage(idx)}
                      aria-label={`Voir la photo ${idx + 1}`}
                      aria-pressed={idx === activeImage}
                    >
                      <img src={img.thumb} alt="" loading="lazy" decoding="async" width={img.width} height={img.height} />
                    </button>
                  ))}
                </div>
                <p className="gallery-hint">Cliquez sur la photo principale pour l'agrandir.</p>
              </div>
          </div>
        </div>
      </section>

      <section className="section tarifs" id="tarifs">
        <div className="container">
          <div className="section-head center">
            <p className="section-label">Nos tarifs</p>
            <h2 className="section-title">Des formules simples et claires</h2>
            <p className="section-desc">Choisissez la formule qui correspond à votre besoin. Sans surprise.</p>
          </div>

          <div className="tarifs-grid">
            <div className="tarif-card">
              <div className="tarif-card-head">
                <p className="tarif-type">Formule 1</p>
                <h3 className="tarif-name">Livraison simple</h3>
                <p className="tarif-tagline">Vous récupérez le projecteur, prêt à l'emploi.</p>
              </div>
              <ul className="tarif-prices">
                <li className="tarif-row"><span className="tarif-duration">4 heures</span><span className="tarif-amount">5 000 <small>FCFA</small></span></li>
                <li className="tarif-row"><span className="tarif-duration">Demi-journée</span><span className="tarif-amount">7 500 <small>FCFA</small></span></li>
                <li className="tarif-row"><span className="tarif-duration">Journée</span><span className="tarif-amount">10 000 <small>FCFA</small></span></li>
              </ul>
              <button className="btn btn-outline-dark btn-block" onClick={() => { setForm((p) => ({ ...p, formule: 'simple' })); goTo('reservation') }}>Choisir cette formule</button>
            </div>

            <div className="tarif-card featured">
              <div className="tarif-popular">Recommandé</div>
              <div className="tarif-card-head">
                <p className="tarif-type">Formule 2</p>
                <h3 className="tarif-name">Livraison avec installation</h3>
                <p className="tarif-tagline">On vous livre et on installe le projecteur sur place.</p>
              </div>
              <ul className="tarif-prices">
                <li className="tarif-row"><span className="tarif-duration">4 heures</span><span className="tarif-amount">7 500 <small>FCFA</small></span></li>
                <li className="tarif-row"><span className="tarif-duration">Demi-journée</span><span className="tarif-amount">10 000 <small>FCFA</small></span></li>
                <li className="tarif-row"><span className="tarif-duration">Journée</span><span className="tarif-amount">15 000 <small>FCFA</small></span></li>
              </ul>
              <button className="btn btn-primary btn-block" onClick={() => { setForm((p) => ({ ...p, formule: 'installation' })); goTo('reservation') }}>Choisir cette formule</button>
            </div>
          </div>

          <div className="tarifs-conditions">
            <h3 className="tarifs-conditions-title">Conditions complémentaires</h3>
            <ul className="conditions-list">
              <li><span className="cond-icon"><IconCheck /></span><span><strong>Heure supplémentaire :</strong> 1 000 FCFA.</span></li>
              <li><span className="cond-icon"><IconCheck /></span><span><strong>Livraison hors zone proche :</strong> supplément selon la distance.</span></li>
              <li><span className="cond-icon"><IconCheck /></span><span><strong>Caution remboursable :</strong> 30 000 FCFA, sous réserve de confirmation.</span></li>
              <li><span className="cond-icon"><IconCheck /></span><span><strong>Réservation :</strong> avec acompte de 50 %.</span></li>
            </ul>
            <p className="conditions-note">Les frais de déplacement éventuels sont communiqués avant confirmation. La caution n'est pas un frais de location : elle est restituée après vérification du matériel.</p>
          </div>
        </div>
      </section>

      <section className="section reservation" id="reservation">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Réservation</p>
            <h2 className="section-title">Réservez votre vidéoprojecteur</h2>
            <p className="section-desc">Remplissez le formulaire ci-dessous. Votre demande sera envoyée directement sur WhatsApp pour confirmation.</p>
          </div>

          <div className="reservation-layout">
            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="form-block">
                <div className="form-block-head">
                  <span className="form-step">1</span>
                  <div>
                    <h3 className="form-block-title">Informations du client</h3>
                    <p className="form-block-sub">Pour vous recontacter et confirmer la réservation.</p>
                  </div>
                </div>
                <div className="field-grid">
                  <label className="field">
                    <span className="field-label">Nom et prénom <span className="req">*</span></span>
                    <input className={`input ${errors.nom ? 'input-error' : ''}`} type="text" name="nom" value={form.nom} onChange={handleChange} placeholder="Ex : Moussa Diop" autoComplete="name" aria-invalid={!!errors.nom} aria-describedby={errors.nom ? 'err-nom' : undefined} />
                    {errors.nom && <span className="error-msg" id="err-nom" role="alert">{errors.nom}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Numéro WhatsApp <span className="req">*</span></span>
                    <input className={`input ${errors.telephone ? 'input-error' : ''}`} type="tel" name="telephone" value={form.telephone} onChange={handleChange} placeholder="Ex : 77 123 45 67" autoComplete="tel" aria-invalid={!!errors.telephone} aria-describedby={errors.telephone ? 'err-telephone' : undefined} />
                    {errors.telephone && <span className="error-msg" id="err-telephone" role="alert">{errors.telephone}</span>}
                  </label>
                  <label className="field field-full">
                    <span className="field-label">Adresse ou quartier <span className="req">*</span></span>
                    <input className={`input ${errors.adresseClient ? 'input-error' : ''}`} type="text" name="adresseClient" value={form.adresseClient} onChange={handleChange} placeholder="Ex : Sacré-Coeur 3, Dakar" autoComplete="street-address" aria-invalid={!!errors.adresseClient} aria-describedby={errors.adresseClient ? 'err-adresseClient' : undefined} />
                    {errors.adresseClient && <span className="error-msg" id="err-adresseClient" role="alert">{errors.adresseClient}</span>}
                  </label>
                </div>
              </div>

              <div className="form-block">
                <div className="form-block-head">
                  <span className="form-step">2</span>
                  <div>
                    <h3 className="form-block-title">Informations sur la location</h3>
                    <p className="form-block-sub">Quand avez-vous besoin du projecteur ?</p>
                  </div>
                </div>
                <div className="field-grid">
                  <label className="field">
                    <span className="field-label">Date souhaitée <span className="req">*</span></span>
                    <input className={`input ${errors.date ? 'input-error' : ''}`} type="date" name="date" value={form.date} onChange={handleChange} min={today} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'err-date' : undefined} />
                    {errors.date && <span className="error-msg" id="err-date" role="alert">{errors.date}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Heure de début <span className="req">*</span></span>
                    <input className={`input ${errors.heure ? 'input-error' : ''}`} type="time" name="heure" value={form.heure} onChange={handleChange} aria-invalid={!!errors.heure} aria-describedby={errors.heure ? 'err-heure' : undefined} />
                    {errors.heure && <span className="error-msg" id="err-heure" role="alert">{errors.heure}</span>}
                  </label>
                  <label className="field field-full">
                    <span className="field-label">Durée <span className="req">*</span></span>
                    <div className="segmented" role="radiogroup" aria-label="Durée de location">
                      {DURATION_OPTIONS.map((opt) => (
                        <label key={opt} className={`segmented-option ${form.duree === opt ? 'active' : ''}`}>
                          <input type="radio" name="duree" value={opt} checked={form.duree === opt} onChange={handleChange} />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </label>
                </div>
              </div>

              <div className="form-block">
                <div className="form-block-head">
                  <span className="form-step">3</span>
                  <div>
                    <h3 className="form-block-title">Choix de la prestation</h3>
                    <p className="form-block-sub">Le tarif s'affiche automatiquement selon votre choix.</p>
                  </div>
                </div>
                <div className="formule-options">
                  <label className={`formule-option ${form.formule === 'simple' ? 'active' : ''}`}>
                    <input type="radio" name="formule" value="simple" checked={form.formule === 'simple'} onChange={handleChange} />
                    <span className="formule-radio" aria-hidden="true"></span>
                    <span className="formule-content">
                      <span className="formule-name">Livraison simple</span>
                      <span className="formule-desc">Le projecteur vous est livré, prêt à l'emploi.</span>
                    </span>
                    <span className="formule-price">{formatFCFA(PRICES.simple[form.duree])} <small>FCFA</small></span>
                  </label>
                  <label className={`formule-option ${form.formule === 'installation' ? 'active' : ''}`}>
                    <input type="radio" name="formule" value="installation" checked={form.formule === 'installation'} onChange={handleChange} />
                    <span className="formule-radio" aria-hidden="true"></span>
                    <span className="formule-content">
                      <span className="formule-name">Livraison avec installation</span>
                      <span className="formule-desc">Nous livrons et installons le projecteur sur place.</span>
                    </span>
                    <span className="formule-price">{formatFCFA(PRICES.installation[form.duree])} <small>FCFA</small></span>
                  </label>
                </div>
                <p className="formule-hint">Tarif affiché pour : <strong>{form.duree}</strong>.</p>
              </div>

              <div className="form-block">
                <div className="form-block-head">
                  <span className="form-step">4</span>
                  <div>
                    <h3 className="form-block-title">Lieu de livraison</h3>
                    <p className="form-block-sub">Où devons-nous livrer le projecteur ?</p>
                  </div>
                </div>
                <div className="field-grid">
                  <label className="field">
                    <span className="field-label">Quartier <span className="req">*</span></span>
                    <input className={`input ${errors.quartier ? 'input-error' : ''}`} type="text" name="quartier" value={form.quartier} onChange={handleChange} placeholder="Ex : Almadies" aria-invalid={!!errors.quartier} aria-describedby={errors.quartier ? 'err-quartier' : undefined} />
                    {errors.quartier && <span className="error-msg" id="err-quartier" role="alert">{errors.quartier}</span>}
                  </label>
                  <label className="field">
                    <span className="field-label">Adresse ou point de repère <span className="req">*</span></span>
                    <input className={`input ${errors.pointRepere ? 'input-error' : ''}`} type="text" name="pointRepere" value={form.pointRepere} onChange={handleChange} placeholder="Ex : Immeuble X, près de..." aria-invalid={!!errors.pointRepere} aria-describedby={errors.pointRepere ? 'err-pointRepere' : undefined} />
                    {errors.pointRepere && <span className="error-msg" id="err-pointRepere" role="alert">{errors.pointRepere}</span>}
                  </label>
                  <label className="field field-full">
                    <span className="field-label">Instructions supplémentaires <span className="opt">(facultatif)</span></span>
                    <input className="input" type="text" name="instructions" value={form.instructions} onChange={handleChange} placeholder="Ex : appeler à l'arrivée, 2e étage..." />
                  </label>
                </div>
              </div>

              <div className="form-block">
                <div className="form-block-head">
                  <span className="form-step">5</span>
                  <div>
                    <h3 className="form-block-title">Informations complémentaires</h3>
                    <p className="form-block-sub">Précisez le contexte de votre événement (facultatif).</p>
                  </div>
                </div>
                <label className="field">
                  <span className="field-label">Votre message <span className="opt">(facultatif)</span></span>
                  <textarea className="input textarea" name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Ex : Soutenance à l'UCAD, besoin d'un écran clair, environ 30 personnes..." />
                </label>
              </div>

              <div className="form-block recap-block">
                <div className="form-block-head">
                  <span className="form-step recap-icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </span>
                  <div>
                    <h3 className="form-block-title">Récapitulatif</h3>
                    <p className="form-block-sub">Vérifiez vos informations avant l'envoi.</p>
                  </div>
                </div>
                <div className="recap">
                  <div className="recap-row"><span className="recap-label">Nom du client</span><span className="recap-value">{form.nom.trim() || '—'}</span></div>
                  <div className="recap-row"><span className="recap-label">Date de réservation</span><span className="recap-value">{formatDateFr(form.date)}</span></div>
                  <div className="recap-row"><span className="recap-label">Heure</span><span className="recap-value">{form.heure || '—'}</span></div>
                  <div className="recap-row"><span className="recap-label">Durée</span><span className="recap-value">{form.duree}</span></div>
                  <div className="recap-row"><span className="recap-label">Formule sélectionnée</span><span className="recap-value">{FORMULE_LABELS[form.formule]}</span></div>
                  <div className="recap-divider"></div>
                  <div className="recap-row"><span className="recap-label">Prix de location</span><span className="recap-value price">{formatFCFA(prix)} FCFA</span></div>
                  <div className="recap-row"><span className="recap-label">Frais de livraison</span><span className="recap-value muted">À confirmer si nécessaire</span></div>
                  <div className="recap-row"><span className="recap-label">Caution remboursable</span><span className="recap-value">{formatFCFA(CAUTION)} FCFA</span></div>
                  <div className="recap-row highlight"><span className="recap-label">Acompte indicatif (50 %)</span><span className="recap-value">{formatFCFA(acompte)} FCFA</span></div>
                </div>
                <p className="recap-note">La caution n'est pas incluse dans le prix de location ni dans l'acompte. Les frais de déplacement éventuels sont communiqués avant confirmation.</p>
                <p className="recap-confirm">Votre réservation sera confirmée après validation de la disponibilité et des conditions par notre équipe.</p>

                <label className={`consent ${errors.accepteConditions ? 'consent-error' : ''}`}>
                  <input type="checkbox" name="accepteConditions" checked={form.accepteConditions} onChange={handleChange} aria-invalid={!!errors.accepteConditions} aria-describedby={errors.accepteConditions ? 'err-accepte' : undefined} />
                  <span className="consent-box" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="consent-text">
                    Je reconnais avoir pris connaissance des <button type="button" className="link-btn" onClick={openConditions}>conditions de location et des consignes de sécurité</button> du vidéoprojecteur. <span className="req">*</span>
                  </span>
                </label>
                {errors.accepteConditions && <span className="error-msg" id="err-accepte" role="alert">{errors.accepteConditions}</span>}

                {notice && (
                  <div className="notice" role="status" aria-live="polite">
                    <span className="notice-icon" aria-hidden="true"><IconWhatsApp /></span>
                    <p>{notice}</p>
                  </div>
                )}

                <button type="submit" className="btn btn-whatsapp btn-block btn-submit">
                  <IconWhatsApp />
                  <span>Envoyer ma demande sur WhatsApp</span>
                </button>
                <p className="submit-hint">En cliquant, WhatsApp s'ouvrira avec votre message pré-rempli. Vous pourrez le vérifier avant de l'envoyer.</p>
              </div>
            </form>

            <aside className="reservation-aside">
              <div className="aside-card">
                <h3 className="aside-title">Besoin d'aide ?</h3>
                <p className="aside-text">Une question avant de réserver ? Contactez-nous directement sur WhatsApp, nous vous répondons rapidement.</p>
                <a className="btn btn-outline-dark btn-block" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp />
                  <span>Discuter sur WhatsApp</span>
                </a>
                <div className="aside-divider"></div>
                <ul className="aside-points">
                  <li><IconClock /><span><strong>Réponse rapide</strong><br />Confirmation selon disponibilité</span></li>
                  <li><IconPin /><span><strong>Livraison à Dakar</strong><br />Frais selon la zone</span></li>
                  <li><IconShield /><span><strong>Matériel vérifié</strong><br />Projecteur AMEELA prêt à l'emploi</span></li>
                </ul>
              </div>
              <div className="aside-card aside-card-soft">
                <p className="aside-mini-title">Ce qu'il faut savoir</p>
                <ul className="aside-checks">
                  <li>Réservation confirmée après validation de la disponibilité.</li>
                  <li>Acompte de 50 % pour bloquer la réservation.</li>
                  <li>Caution remboursable de 30 000 FCFA (non incluse dans le prix).</li>
                  <li>Frais de déplacement éventuels communiqués avant confirmation.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {conditionsOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="conditions-title" onClick={(e) => { if (e.target === e.currentTarget) setConditionsOpen(false) }}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <p className="section-label">Location Projecteur</p>
                <h2 className="modal-title" id="conditions-title">Conditions de location et consignes de sécurité</h2>
              </div>
              <button className="modal-close" onClick={() => setConditionsOpen(false)} aria-label="Fermer">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
              </button>
            </div>
            <div className="modal-body">
              <p className="modal-intro">Merci de respecter les règles suivantes pour garantir le bon fonctionnement du vidéoprojecteur AMEELA et la sécurité de tous.</p>
              <ul className="rules-list">
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Le client doit utiliser normalement le projecteur.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Il est interdit d'ouvrir, démonter ou modifier l'appareil.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Ne pas couvrir les ouvertures de ventilation.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Ne pas exposer le projecteur à l'eau ou à l'humidité.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Ne pas déplacer l'appareil lorsqu'il fonctionne ou lorsqu'il est encore chaud.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Utiliser une alimentation électrique adaptée.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Ne pas confier l'appareil à une autre personne sans autorisation.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Signaler immédiatement toute panne ou tout dommage.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Restituer tous les accessoires.</span></li>
                <li><span className="rule-bullet" aria-hidden="true"></span><span>Les dommages imputables à une mauvaise utilisation peuvent engager la responsabilité du client, après vérification.</span></li>
              </ul>
              <p className="modal-note">Les modalités complètes figurent dans le contrat de location.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setConditionsOpen(false)}>J'ai compris</button>
            </div>
          </div>
        </div>
      )}

      {lightboxOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo agrandie" onClick={(e) => { if (e.target === e.currentTarget) setLightboxOpen(false) }}>
          <button className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Fermer">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
          <button className="lightbox-nav prev" onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)} aria-label="Photo précédente">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={images[activeImage].src} alt={images[activeImage].alt} className="lightbox-img" width={images[activeImage].width} height={images[activeImage].height} />
            <figcaption className="lightbox-caption">{images[activeImage].alt} — {activeImage + 1}/{images.length}</figcaption>
          </figure>
          <button className="lightbox-nav next" onClick={() => setActiveImage((i) => (i + 1) % images.length)} aria-label="Photo suivante">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      )}

      <footer className="footer" id="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-brand-name">
              <span className="brand-icon" aria-hidden="true"><IconProjector /></span>
              <span className="brand-name">LOCATION <span className="brand-accent">PROJECTEUR</span></span>
            </div>
            <p className="footer-tagline">Location de vidéoprojecteur AMEELA à Dakar.</p>
            <a className="footer-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp />
              <span>+221 77 842 80 00</span>
            </a>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Navigation</p>
            <ul className="footer-links">
              <li><a href="#accueil" onClick={(e) => { e.preventDefault(); goTo('accueil') }}>Accueil</a></li>
              <li><a href="#tarifs" onClick={(e) => { e.preventDefault(); goTo('tarifs') }}>Nos tarifs</a></li>
              <li><a href="#reservation" onClick={(e) => { e.preventDefault(); goTo('reservation') }}>Réservation</a></li>
              <li><button className="footer-link-btn" onClick={openConditions}>Conditions de location</button></li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Contact</p>
            <ul className="footer-links">
              <li><span className="footer-muted">Dakar, Sénégal</span></li>
              <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp : +221 77 842 80 00</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Location Projecteur. Tous droits réservés.</p>
        </div>
      </footer>

    </div>
  )
}
