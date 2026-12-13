import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  bancTekki,
  certifications,
  chiffresPencum,
  competences,
  contact,
  formation,
  langues,
  realisations,
  savoirFaire,
  services,
} from './data'

const base = import.meta.env.BASE_URL
const photo = `${base}portrait.jpg`

function Lien({ url, children }: { url: string; children: ReactNode }) {
  const externe = url.startsWith('http')
  return (
    <a href={url} {...(externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

function Rubrique({ id, nom, children }: { id: string; nom: string; children: ReactNode }) {
  return (
    <section className="rubrique" id={id} aria-labelledby={`${id}-titre`}>
      <h2 className="rubrique-nom" id={`${id}-titre`}>
        {nom}
      </h2>
      <div className="rubrique-corps">{children}</div>
    </section>
  )
}

// Le ∞ du logo JoOb : les savoir-faire y tournent en boucle.
function Infini({ mots }: { mots: string[] }) {
  const chemin =
    'M300,170 C370,60 560,40 560,170 C560,300 370,280 300,170 C230,60 40,40 40,170 C40,300 230,280 300,170 Z'
  const motif = mots.join('  ✦  ') + '  ✦  '
  const refChemin = useRef<SVGPathElement>(null)
  const refTexte = useRef<SVGTextPathElement>(null)
  const [repetitions, setRepetitions] = useState(4)

  useEffect(() => {
    const p = refChemin.current
    const t = refTexte.current
    if (!p || !t) return
    const longueurChemin = p.getTotalLength()
    const longueurTotale = (t.parentNode as SVGTextElement).getComputedTextLength()
    const longueurMotif = longueurTotale / repetitions
    const besoin = Math.ceil(longueurChemin / longueurMotif) + 1
    if (besoin !== repetitions) {
      setRepetitions(besoin)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let image = 0
    const debut = performance.now()
    const vitesse = 38 // unités par seconde
    const tourne = (maintenant: number) => {
      const decalage = ((maintenant - debut) / 1000) * vitesse
      t.setAttribute('startOffset', String(-(decalage % longueurMotif)))
      image = requestAnimationFrame(tourne)
    }
    image = requestAnimationFrame(tourne)
    return () => cancelAnimationFrame(image)
  }, [repetitions])

  return (
    <figure className="infini">
      <svg viewBox="0 0 600 340" role="img" aria-label={`Une infinité de savoir-faire : ${mots.join(', ')}`}>
        <defs>
          <linearGradient id="degrade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd23f" />
            <stop offset="0.55" stopColor="#ffa21a" />
            <stop offset="1" stopColor="#f2611c" />
          </linearGradient>
        </defs>
        <path
          id="boucle"
          ref={refChemin}
          d={chemin}
          fill="none"
          stroke="url(#degrade)"
          strokeWidth="46"
          strokeLinejoin="round"
        />
        <text className="infini-mots" dy="6" aria-hidden="true">
          <textPath ref={refTexte} href="#boucle">
            {motif.repeat(repetitions)}
          </textPath>
        </text>
      </svg>
      <figcaption>Une infinité de savoir-faire</figcaption>
    </figure>
  )
}

function Banc() {
  const max = 60
  return (
    <figure className="banc">
      <figcaption>
        <strong>Tekki face aux autres modèles</strong>
        <span>Français vers wolof, phrases du quotidien. Score chrF++, plus haut c’est mieux.</span>
      </figcaption>
      <ol className="barres">
        {bancTekki.map((m) => (
          <li key={m.nom} className={m.nous ? 'nous' : undefined}>
            <span className="barre-nom">
              {m.nom}
              <small>{m.taille} de paramètres</small>
            </span>
            <span className="barre-piste" aria-hidden="true">
              <span className="barre" style={{ width: `${(m.score / max) * 100}%` }} />
            </span>
            <span className="barre-score">{m.score.toFixed(1).replace('.', ',')}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default function App() {
  return (
    <>
      <a className="saut" href="#contenu">
        Aller au contenu
      </a>
      <header className="entete">
        <a className="marque" href="#haut" aria-label="JoOb, retour en haut">
          <img src={`${base}joob-marque.png`} alt="JoOb" width={613} height={399} />
        </a>
        <nav aria-label="Sections">
          <a href="#pencum">Péncum Wolof</a>
          <a href="#realisations">Réalisations</a>
          <a href="#services">Services</a>
          <a href="#parcours">Parcours</a>
          <a className="nav-contact" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <main id="contenu">
        <section className="accueil" id="haut" aria-labelledby="accueil-titre">
          <div className="accueil-texte">
            <img className="avatar" src={photo} alt="Portrait de Pape Moussa Diop" width={820} height={923} />
            <h1 id="accueil-titre">Pape Moussa Diop</h1>
            <p className="accroche">
              Fondateur de JoOb. Ingénieur en systèmes d’information et données, je construis des outils d’IA et des
              sites web, du jeu de données jusqu’au serveur.
            </p>
            <p className="accroche-pencum">
              Mon projet phare : <strong>Péncum Wolof</strong>, une IA qui traduit et comprend le wolof.
            </p>
            <p className="actions">
              <a className="bouton bouton-plein" href="#pencum">
                Découvrir Péncum Wolof
              </a>
              <a className="bouton bouton-contour" href="#contact">
                Me contacter
              </a>
            </p>
          </div>
          <Infini mots={savoirFaire} />
        </section>

        <Rubrique id="pencum" nom="Projet phare">
          <h3 className="titre-projet">Péncum Wolof</h3>
          <p className="chapo">
            En wolof, le pénc est la place où l’on se retrouve pour parler. Péncum Wolof en est la version en ligne :
            on y apprend la langue, on cherche un mot, on traduit, et on parle à une IA qui comprend le wolof.
          </p>
          <p>
            J’ai tout fait de bout en bout : la collecte et le nettoyage des données, l’entraînement des modèles, leur
            compression pour tourner sans GPU, le serveur, l’API et le site.
          </p>
          <dl className="chiffres">
            {chiffresPencum.map((c) => (
              <div key={c.valeur}>
                <dt>{c.valeur}</dt>
                <dd>{c.libelle}</dd>
              </div>
            ))}
          </dl>
          <Banc />
          <p className="liens">
            <Lien url="https://pencumwolof.com/">Ouvrir Péncum Wolof</Lien>
            <Lien url="https://pencumwolof.com/ia/">Voir les modèles et leurs scores</Lien>
          </p>
        </Rubrique>

        <Rubrique id="realisations" nom="Réalisations">
          <ol className="chrono">
            {realisations.map((r) => (
              <li key={r.titre}>
                <span className="annee">{r.annee}</span>
                <div>
                  <h3>{r.titre}</h3>
                  <p>{r.texte}</p>
                  {r.liens && (
                    <p className="liens">
                      {r.liens.map((l) => (
                        <Lien key={l.url} url={l.url}>
                          {l.label}
                        </Lien>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Rubrique>

        <Rubrique id="services" nom="Services">
          <p className="chapo">Ce que JoOb peut faire pour vous.</p>
          <dl className="services">
            {services.map((s) => (
              <div key={s.titre}>
                <dt>{s.titre}</dt>
                <dd>
                  {s.texte}
                  {s.lien && (
                    <>
                      {' '}
                      <Lien url={s.lien.url}>{s.lien.label}</Lien>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Rubrique>

        <Rubrique id="competences" nom="Compétences">
          <dl className="competences">
            {competences.map((c) => (
              <div key={c.domaine}>
                <dt>{c.domaine}</dt>
                <dd>
                  <ul>
                    {c.liste.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Rubrique>

        <Rubrique id="parcours" nom="Parcours">
          <h3 className="sous-titre">Formation</h3>
          <ul className="parcours">
            {formation.map((f) => (
              <li key={f.titre}>
                <span className="periode">{f.periode}</span>
                <span>
                  <strong>{f.titre}</strong>
                  <br />
                  {f.lieu}
                </span>
              </li>
            ))}
          </ul>
          <h3 className="sous-titre">Certifications</h3>
          <ul className="parcours">
            {certifications.map((c) => (
              <li key={c.titre}>
                <span className="periode">{c.date}</span>
                <span>
                  <strong>{c.titre}</strong>
                  <br />
                  {c.organisme}
                </span>
              </li>
            ))}
          </ul>
          <h3 className="sous-titre">Langues</h3>
          <p className="langues">
            {langues.map((l, i) => (
              <span key={l.langue}>
                <strong>{l.langue}</strong>, {l.niveau}
                {i < langues.length - 1 ? ' ; ' : '.'}
              </span>
            ))}
          </p>
        </Rubrique>

        <Rubrique id="contact" nom="Contact">
          <p className="chapo">Un projet, une mission, une question sur Péncum Wolof ? Écrivez-moi.</p>
          <p className="contact-cta">
            <a className="bouton bouton-plein" href={`mailto:${contact.email}`}>
              Écrire à JoOb
            </a>
          </p>
          <ul className="contact">
            <li>
              <span>E-mail</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <span>Téléphone</span>
              <a href={contact.telLien}>{contact.telephone}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <Lien url={contact.whatsapp}>Envoyer un message</Lien>
            </li>
            <li>
              <span>LinkedIn</span>
              <Lien url={contact.linkedin}>linkedin.com/in/joob1812</Lien>
            </li>
            <li>
              <span>GitHub</span>
              <Lien url={contact.github}>github.com/joob1812</Lien>
            </li>
          </ul>
        </Rubrique>
      </main>

      <footer className="pied">
        <img src={`${base}joob-logo.png`} alt="Logo JoOb : Joob, une infinité de savoir-faire" width={613} height={571} />
        <p>JoOb, {new Date().getFullYear()}. Fait à Khombole, au Sénégal.</p>
      </footer>
    </>
  )
}
