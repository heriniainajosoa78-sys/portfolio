// Informations extraites du CV fourni. Vérifie les coordonnées avant toute publication publique.
export const profile = {
  firstName: 'Heriniaina Josoa',
  lastName: 'RAKOTOMALALA',
  fullName: 'Heriniaina Josoa RAKOTOMALALA',
  role: 'Étudiant en troisième année de Licence en Informatique',
  specialty: 'Administration systèmes & réseaux',
  location: 'Antananarivo 101, Madagascar',
  address: 'Antananarivo, Madagascar',
  phone: '+261 38 15 99 685',
  email: 'Heriniainajosoa78@gmail.com',
  school: 'ESMIA Innovation',
  study: 'Licence 3 en Informatique',
  studyPeriod: '2025 – Aujourd’hui',
  availability: 'Disponible à partir de janvier 2027 — stage de 6 mois',
  cvPath: '/documents/CV-Josoa.pdf',
  portrait: '/images/portrait.webp',
  github: '',
  linkedin: '',
  intro:
    'Étudiant en troisième année de Licence en Informatique à ESMIA Innovation, je souhaite développer mes compétences en administration des systèmes et réseaux informatiques. Motivé, rigoureux et organisé, je souhaite mettre en pratique mes acquis académiques et progresser dans un environnement professionnel.',
}

export const skillGroups = [
  {
    group: 'Réseaux & systèmes',
    description: 'Configuration, administration et sécurisation des infrastructures.',
    items: ['DHCP', 'DNS', 'SSH', 'FTP', 'VLAN', 'Routage inter-VLAN', 'Linux', 'Windows'],
  },
  {
    group: 'Outils & technologies',
    description: 'Environnements de travail, modélisation et virtualisation.',
    items: ['Docker', 'Cisco Packet Tracer', 'Visual Studio Code', 'Eclipse', 'UML', 'Merise'],
  },
  {
    group: 'Programmation',
    description: 'Développement d’applications et interfaces web.',
    items: ['Python', 'PHP', 'HTML', 'CSS', 'Node.js', 'React', 'JSP'],
  },
  {
    group: 'Bases de données & bureautique',
    description: 'Stockage, interrogation des données et outils de productivité.',
    items: ['SQL', 'MySQL', 'PostgreSQL', 'Microsoft Word', 'Excel', 'PowerPoint'],
  },
]

export const projects = [
  {
    number: '01',
    category: 'Réseaux · Cisco Packet Tracer',
    title: 'Conception d’un réseau d’entreprise avec VLAN',
    description: 'Segmentation du réseau en VLAN pour les services Administration, Informatique et Comptabilité. Configuration du routage inter-VLAN, des trunks et du service DHCP.',
    tags: ['VLAN', 'Inter-VLAN', 'Trunk', 'DHCP'],
    status: 'Projet académique',
    visual: 'network',
  },
  {
    number: '02',
    category: 'Sécurité réseau · Cisco Packet Tracer',
    title: 'Sécurisation et haute disponibilité',
    description: 'Sécurisation des équipements avec Port Security et SSH. Mise en place de liens redondants avec STP et agrégation EtherChannel. Réalisation de tests de sécurité, simulation de pannes et vérification de la continuité des communications.',
    tags: ['Port Security', 'SSH', 'STP', 'EtherChannel'],
    status: 'Projet académique',
    visual: 'security',
  },
  {
    number: '03',
    category: 'Application web & mobile',
    title: 'Tantsaha Connect',
    description: 'Conception d’une application web et mobile nommée Tantsaha Connect, développée avec React et Node.js.',
    tags: ['React', 'Node.js'],
    status: 'Projet académique',
    visual: 'code',
  },
  {
    number: '04',
    category: 'Développement web',
    title: 'Site de rencontre',
    description: 'Réalisation d’un site de rencontre avec JSP et MySQL.',
    tags: ['JSP', 'MySQL'],
    status: 'Projet académique',
    visual: 'web',
  },
  {
    number: '05',
    category: 'Développement web',
    title: 'Gestion d’un tournoi de football',
    description: 'Développement d’un système de gestion d’un tournoi de football avec JSP et MySQL.',
    tags: ['JSP', 'MySQL'],
    status: 'Projet académique',
    visual: 'web',
  },
]

export const education = [
  {
    period: '2025 – Aujourd’hui',
    title: 'Licence 3 en Informatique',
    place: 'ESMIA Innovation — Antanimena, enceinte Durand Gilbert (DG Center)',
    detail: 'Résultats : Projet en réseaux 19/20 · Framework JavaScript 18/20 · Framework Python 18/20.',
  },
  {
    period: '2024',
    title: 'Baccalauréat — série D',
    place: 'Lycée privé Saint-Pierre, Ambatondrazaka',
    detail: 'Baccalauréat série D.',
  },
]

export const experiences = [
  {
    period: '2026',
    title: 'Conférence et immersion technologique',
    place: 'Orange 5G Lab',
    detail: 'Découverte des infrastructures 5G.',
  },
  {
    period: '2023 – 2024',
    title: 'Assistant coach de football U14',
    place: 'Panague FC — Ambatondrazaka',
    detail: 'Organisation et animation des séances d’entraînement, gestion et coordination des activités du groupe, développement du travail d’équipe.',
  },
]

export const languages = [
  { name: 'Malagasy', level: 'Langue maternelle' },
  { name: 'Français', level: 'Avancé' },
  { name: 'Anglais', level: 'Intermédiaire' },
]

export const interests = ['Football', 'Art culinaire', 'Jeux vidéo', 'Photographie']
