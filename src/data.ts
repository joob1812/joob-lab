// Tout le contenu du site, au même endroit, pour le mettre à jour sans toucher au design.

export const contact = {
  email: 'joob.18.12@gmail.com',
  telephone: '+221 78 464 17 63',
  telLien: 'tel:+221784641763',
  whatsapp: 'https://wa.me/221784641763',
  linkedin: 'https://www.linkedin.com/in/joob1812/',
  github: 'https://github.com/joob1812',
}

export const sens = [
  {
    texte: 'Nom de famille wolof, que l’état civil écrit « Diop ».',
  },
  {
    texte:
      'Marque de Pape Moussa Diop, ingénieur en systèmes d’information et données. Il construit des outils d’IA et des sites web, du jeu de données jusqu’au serveur.',
  },
  {
    abrev: 'Par ext.',
    texte:
      'Tout ce qui sort de cet atelier : Péncum Wolof, des modèles d’IA pour le wolof, des sites et des identités visuelles.',
  },
]

export const chiffresPencum = [
  { valeur: '10 926', libelle: 'mots dans le dictionnaire en ligne' },
  { valeur: '50,8', libelle: 'chrF++ pour Tekki en français vers wolof, le meilleur score de notre banc d’essai' },
  { valeur: '18,1 %', libelle: 'd’erreur sur les mots pour Wax, sur de la parole spontanée (Kallaama)' },
  { valeur: '5 600 F', libelle: 'CFA par mois : le serveur qui fait tourner les deux modèles, sans GPU' },
]

// Français → wolof, phrases du quotidien, chrF++ (plus haut = mieux)
export const bancTekki = [
  { nom: 'Tekki v1.1', taille: '1,5 Md', score: 50.8, nous: true },
  { nom: 'Oolel-8B', taille: '8 Md', score: 45.5 },
  { nom: 'Orange 4B', taille: '4 Md', score: 44.2 },
  { nom: 'Orange 8B', taille: '8 Md', score: 41.1 },
  { nom: 'NLLB 1.3B', taille: '1,3 Md', score: 40.6 },
  { nom: 'NLLB 600M', taille: '0,6 Md', score: 29.7 },
]

export const realisations = [
  {
    annee: '2026',
    titre: 'Péncum Wolof',
    texte:
      'Une plateforme pour apprendre le wolof, avec ses propres modèles d’IA : Tekki traduit le français et le wolof, Wax transcrit le wolof parlé. Entraînés, compressés et mis en ligne sur mon serveur.',
    liens: [
      { label: 'Ouvrir le site', url: 'https://pencumwolof.com/' },
      { label: 'Le labo IA', url: 'https://pencumwolof.com/ia/' },
    ],
  },
  {
    annee: '2025',
    titre: 'Deep learning et cloud',
    texte:
      'La certification NVIDIA Fundamentals of Deep Learning, puis des laboratoires AWS : réseau privé (VPC), sous-réseaux publics et privés, NAT, accès par bastion.',
  },
  {
    annee: '2023',
    titre: 'Joob-App',
    texte: 'La première version de ce site, en React.',
  },
  {
    annee: '2022',
    titre: 'Club Fédérateur des Sciences',
    texte:
      'J’ai fondé l’une des structures étudiantes les plus actives de l’Université Amadou Mahtar Mbow : formations, programmes, événements scientifiques.',
  },
  {
    annee: '2022',
    titre: 'Lancement de JoOb',
    texte:
      'Sites web, logos, infographies et supports de communication. Parmi les premiers projets : des boutiques en ligne et un logiciel de gestion des actes d’état civil.',
  },
  {
    annee: '2018',
    titre: 'Premières machines',
    texte:
      'Au lycée : une voiture filoguidée, un aspirateur, un bras robotique. Le goût de faire marcher les choses vient de là.',
  },
]

export const services = [
  {
    titre: 'Sites web et identité visuelle',
    texte: 'Un site rapide, clair sur mobile, avec un logo et des supports qui vont ensemble.',
  },
  {
    titre: 'IA pour le wolof',
    texte:
      'Traduction et reconnaissance vocale du wolof dans votre application ou votre service client, via l’API de Péncum Wolof (accès sur demande).',
  },
  {
    titre: 'Formations au wolof pour les équipes',
    texte: 'Des parcours sur mesure pour les soignants, les ONG et les entreprises qui travaillent avec un public wolophone.',
    lien: { label: 'Voir les offres', url: 'https://pencumwolof.com/pro/' },
  },
]

export const competences = [
  {
    domaine: 'IA et données',
    liste: [
      'Traitement automatique du langage',
      'Reconnaissance vocale',
      'Affinage de grands modèles de langage (LoRA)',
      'Whisper, CTranslate2, llama.cpp',
      'PyTorch, Hugging Face',
      'Évaluation de modèles (chrF++, WER)',
    ],
  },
  {
    domaine: 'Développement',
    liste: ['Python, FastAPI', 'TypeScript, React', 'HTML, CSS, JavaScript', 'Bases de données'],
  },
  {
    domaine: 'Cloud et DevOps',
    liste: ['Linux, serveurs VPS', 'AWS', 'Docker, Jenkins', 'Git, GitHub Actions', 'Caddy, HTTPS, systemd'],
  },
  {
    domaine: 'Design',
    liste: ['Interfaces web', 'Logos et identité visuelle', 'Infographie', 'Illustrator, Adobe XD'],
  },
]

export const formation = [
  {
    periode: '2021–2026',
    titre: 'Diplôme d’ingénieur, systèmes d’information et données',
    lieu: 'Université Amadou Mahtar Mbow, Diamniadio',
  },
  {
    periode: '2017–2020',
    titre: 'Baccalauréat scientifique',
    lieu: 'Lycée El-Hadji Malick Sy, Thiès',
  },
]

export const certifications = [
  { date: 'mai 2025', titre: 'Fundamentals of Deep Learning', organisme: 'NVIDIA' },
  { date: 'janv. 2025', titre: 'Introduction to Cybersecurity', organisme: 'Cisco' },
]

export const langues = [
  { langue: 'Wolof', niveau: 'langue maternelle' },
  { langue: 'Français', niveau: 'courant' },
  { langue: 'Anglais', niveau: 'intermédiaire' },
  { langue: 'Arabe', niveau: 'lecture et écriture' },
]
