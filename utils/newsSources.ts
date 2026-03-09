import type { NewsSource } from '~/types/news'

export const newsSources: NewsSource[] = [
  {
    id: 'antara',
    name: 'Antara News',
    slug: 'antara-news',
    defaultCategory: 'terkini',
    path: '/antara-news',
    description: 'LKBN Antara - Lembaga Kantor Berita Nasional',
    categories: ['top-news', 'politik', 'hukum', 'ekonomi', 'metro', 'sepakbola', 'olahraga', 'humaniora', 'lifestyle', 'hiburan', 'dunia', 'infografik', 'tekno', 'otomotif', 'warta-bumi', 'rilis-pers']
  },
  {
    id: 'cnn',
    name: 'CNN Indonesia',
    slug: 'cnn-news',
    path: '/cnn-news',
    description: 'Berita Terkini Indonesia dan Dunia',
    categories: ['nasional', 'internasional', 'ekonomi', 'olahraga', 'teknologi', 'hiburan', 'gaya-hidup']
  },
  {
    id: 'cnbc',
    name: 'CNBC Indonesia',
    slug: 'cnbc-news',
    path: '/cnbc-news',
    description: 'Berita Ekonomi dan Bisnis',
    categories: ['market', 'investment', 'news', 'entrepreneur', 'syariah', 'tech', 'lifestyle']
  },
  {
    id: 'republika',
    name: 'Republika',
    slug: 'republika-news',
    path: '/republika-news',
    description: 'Berita Islam dan Nasional',
    categories: ['news', 'daerah', 'khazanah', 'islam', 'internasional', 'bola', 'leisure']
  },
  {
    id: 'tempo',
    name: 'Tempo',
    slug: 'tempo-news',
    path: '/tempo-news',
    description: 'Majalah Berita dan Opini',
    categories: ['nasional', 'bisnis', 'metro', 'dunia', 'bola', 'sport', 'cantik', 'tekno', 'otomotif', 'nusantara']
  },
  {
    id: 'okezone',
    name: 'Okezone',
    slug: 'okezone-news',
    path: '/okezone-news',
    description: 'Portal Berita Online Indonesia',
    categories: ['breaking', 'nasional', 'megapolitan', 'internasional', 'ekonomi', 'bola', 'celebrity', 'techno', 'lifestyle', 'ramadan']
  },
  {
    id: 'kumparan',
    name: 'Kumparan',
    slug: 'kumparan-news',
    path: '/kumparan-news',
    description: 'Berita dari Berbagai Perspektif',
    categories: ['news', 'bisnis', 'tekno', 'entertainment', 'sport', 'otomotif', 'mom', 'food', 'travel', 'hype']
  },
  {
    id: 'tribun',
    name: 'Tribun News',
    slug: 'tribun-news',
    path: '/tribun-news',
    description: 'Berita Daerah dan Nasional',
    categories: ['news', 'bisnis', 'sport', 'superskor', 'seleb', 'lifestyle', 'travel', 'techno', 'otomotif', 'kesehatan', 'jakarta', 'jabar', 'jateng', 'jogja', 'jatim', 'bali', 'kaltim', 'sumsel', 'manado', 'lampung', 'pekanbaru', 'medan']
  },
  {
    id: 'zetizen-jawapos',
    name: 'Zetizen Jawapos',
    slug: 'zetizen-jawapos-news',
    defaultCategory: 'book',
    path: '/zetizen-jawapos-news',
    description: 'Book, Culture & Lifestyle',
    categories: ['book', 'culture', 'lifestyle']
  },
  {
    id: 'vice',
    name: 'Vice Indonesia',
    slug: 'vice-news',
    path: '/vice-news',
    description: 'Youth Culture dan Berita Alternatif',
    categories: ['news']
  },
  {
    id: 'suara',
    name: 'Suara',
    slug: 'suara-news',
    path: '/suara-news',
    description: 'Berita Terpercaya Indonesia',
    categories: ['news', 'bisnis', 'bola', 'entertainment', 'otomotif', 'tekno', 'lifestyle', 'health']
  },
  {
    id: 'voa',
    name: 'VOA Indonesia',
    slug: 'voa-news',
    path: '/voa-news',
    description: 'Voice of America Indonesia',
    categories: ['news']
  }
]

export const getNewsSourceBySlug = (slug: string): NewsSource | undefined => {
  return newsSources.find(source => source.slug === slug)
}

export const getNewsSourceById = (id: string): NewsSource | undefined => {
  return newsSources.find(source => source.id === id)
}
