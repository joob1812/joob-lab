import type { ReactNode } from 'react'
import {
  bancTekki,
  certifications,
  chiffresPencum,
  competences,
  contact,
  formation,
  langues,
  realisations,
  sens,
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
        <article className="entree" id="haut" aria-label="Jóob, présentation">
          <div className="entree-texte">
            <h1 className="vedette">
              Jóob
              <span className="vedette-api" aria-label="prononciation">
                /ɟoːb/
              </span>
            </h1>
            <p className="categorie">nom propre</p>
            <ol className="sens">
              {sens.map((s, i) => (
                <li key={i} style={{ animationDelay: `${300 + i * 260}ms` }}>
                  {s.abrev && <em>{s.abrev} </em>}
                  {s.texte}
                </li>
              ))}
            </ol>
            <p className="devise">
              <em>Devise</em> une infinité de savoir-faire.
            </p>
            <p className="voir-aussi">
              <em>Voir aussi</em> <a href="#pencum">Péncum Wolof</a>, <a href="#contact">contact</a>.
            </p>
          </div>
          <figure className="portrait">
            <img src={photo} alt="Portrait de Pape Moussa Diop" width={820} height={923} />
            <figcaption>Pape Moussa Diop, fondateur de JoOb. Khombole, Sénégal.</figcaption>
          </figure>
        </article>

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
