// Central registry of routes for prerender, sitemap and each page's <Helmet>
// (pages read their title/description through src/lib/seo.js, so there is one copy).
// Blog posts (src/data/postsData.js) are added at the end, one route each.
// Optional per-route fields: noindex (robots noindex, left out of the sitemap), ogType.
import { posts } from '../src/data/postsData.js';

export const SITE = {
  origin: 'https://rupeshmediboyina.dev',
  defaultImage: '/og-card.jpg',
  defaultImageType: 'image/jpeg',
  twitterHandle: '@RupeshKumar4604',
};

export const routes = [
  {
    path: '/',
    title: 'Rupesh Mediboyina | AI Engineer, Data Scientist & Researcher',
    description:
      'AI/ML engineer and researcher at Esri R&D working on multimodal AI, geospatial intelligence, vision-language models, agentic systems, computer vision, and remote sensing.',
    changefreq: 'weekly',
    priority: 1.0,
  },
  {
    path: '/projects',
    title: 'Projects | Rupesh Mediboyina',
    description:
      'Projects by M Rupesh Kumar Yadav: a multi-agent RAG assistant, CNN and vision transformers for hyperspectral imagery, quantum CNNs for satellite imagery, agent tools for remote sensing, and more.',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/career',
    title: 'Career | Rupesh Mediboyina',
    description:
      'Career of M Rupesh Kumar Yadav: Data Scientist at Esri R&D, M.Tech from IIT Bombay, B.Tech from NIT Andhra Pradesh, and research internships in computer vision and machine learning at DRDO and HAL.',
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/research',
    title: 'Research Publications | Rupesh Mediboyina',
    description:
      'Peer-reviewed research by M Rupesh Kumar Yadav on quantum machine learning, hyperspectral imagery, slum detection from satellite imagery and graph-based NLP.',
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/blog',
    title: 'Blog | Rupesh Mediboyina',
    description:
      'Writing by M Rupesh Kumar Yadav: notes, research reviews and tutorials on geospatial foundation models, remote sensing and vision-language models, plus GeoFM Lab and Quantum AI Hub.',
    changefreq: 'monthly',
    priority: 0.6,
  },
  {
    path: '/contact',
    title: 'Contact | Rupesh Mediboyina',
    description:
      'Contact M Rupesh Kumar Yadav (Rupesh Mediboyina) about research collaborations, multimodal and geospatial AI, agents and RAG.',
    changefreq: 'yearly',
    priority: 0.5,
  },
  ...posts.map((p) => ({
    path: p.url,
    title: `${p.title} | Rupesh Mediboyina`,
    description: p.summary,
    changefreq: 'monthly',
    priority: 0.6,
    ogType: 'article',
    noindex: !!p.draft,
  })),
];
