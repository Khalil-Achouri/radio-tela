import footballMatch from '../assets/images/football-match.png';
import cultureEvent from '../assets/images/culture-event.jpg';
import waterOutage from '../assets/images/water-outage.jpg';
import oliveOil from '../assets/images/olive-oil.jpg';
import mediterraneanHarbor from '../assets/images/mediterranean-harbor.jpg';
import radioStudio from '../assets/images/article-radio-studio.jpg';
import oliveFarm from '../assets/images/article-olive-farm.jpg';
import oudMusician from '../assets/images/article-oud-musician.jpg';

export const featuredStories = [
  {
    category: 'À LA UNE',
    title: 'Radio Tela accueille le festival régional de la musique ce week-end',
    description:
      'Trois jours de concerts, de rencontres et de découvertes. La région se retrouve autour de ses artistes et de sa musique.',
    date: '10 novembre 2026',
    topic: 'Culture',
  },
  {
    category: 'VIE LOCALE',
    title: 'À Thala, les initiatives locales font vivre la région',
    description:
      'Portraits, rencontres et projets qui rapprochent les habitants et font rayonner notre territoire.',
    date: '9 novembre 2026',
    topic: 'Vie locale',
  },
  {
    category: 'CULTURE',
    title: 'La musique rassemble les générations à Thala',
    description:
      'Des artistes de la région partagent leurs histoires, leurs traditions et leur passion avec le public.',
    date: '8 novembre 2026',
    topic: 'Culture',
  },
];

export const newsCategories = ['Tout', 'Sport', 'Culture', 'Politique', 'International', 'Économie'];

export const newsItems = [
  {
    id: 1,
    category: 'Sport',
    title: "Le CS Tela s’impose 2-0 à domicile",
    date: '10 nov. 2026',
    readingTime: '3 min',
    tone: 'sport',
    image: footballMatch,
  },
  {
    id: 2,
    category: 'Culture',
    title: 'Rentrée culturelle : le programme de la maison de la culture',
    date: '9 nov. 2026',
    readingTime: '4 min',
    tone: 'culture',
    image: cultureEvent,
  },
  {
    id: 3,
    category: 'Vie locale',
    title: 'Coupures d’eau prévues mardi dans trois quartiers',
    date: '9 nov. 2026',
    readingTime: '2 min',
    tone: 'local',
    image: waterOutage,
  },
  {
    id: 4,
    category: 'Économie',
    title: 'Prix de l’huile d’olive : ce qui change cette saison',
    date: '8 nov. 2026',
    readingTime: '5 min',
    tone: 'economy',
    image: oliveOil,
  },
  {
    id: 5,
    category: 'International',
    title: 'La Méditerranée au cœur de nouveaux échanges',
    date: '8 nov. 2026',
    readingTime: '4 min',
    tone: 'international',
    image: mediterraneanHarbor,
  },
];

export const latestArticles = [
  {
    id: 1,
    category: 'LA VIE DE LA RADIO',
    title: 'Dans les coulisses de la matinale de Radio Tela',
    excerpt: 'Avant le premier café, notre équipe est déjà à l’antenne. Une matinée avec les voix qui vous accompagnent.',
    author: 'Amira Ben Salah',
    date: '9 novembre 2026',
    tone: 'studio',
    initials: 'AB',
    image: radioStudio,
  },
  {
    id: 2,
    category: 'TERROIR',
    title: 'Agriculture : les jeunes qui reprennent les terres familiales',
    excerpt: 'À Thala, une nouvelle génération cultive l’avenir sans oublier ses racines. Rencontre au milieu des oliviers.',
    author: 'Youssef Trabelsi',
    date: '8 novembre 2026',
    tone: 'olive',
    initials: 'YT',
    image: oliveFarm,
  },
  {
    id: 3,
    category: 'CULTURE',
    title: 'Portrait : 30 ans de musique à Thala',
    excerpt: 'Un oud, des souvenirs et une passion intacte. Le parcours d’un musicien qui transmet bien plus que des notes.',
    author: 'Sarra Gharbi',
    date: '7 novembre 2026',
    tone: 'music',
    initials: 'SG',
    image: oudMusician,
  },
];
