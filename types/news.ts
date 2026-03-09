export interface NewsImage {
  small: string
  large: string
}

export interface NewsArticle {
  title: string
  link: string
  contentSnippet?: string
  isoDate?: string
  image?: NewsImage
  category?: string
}

export interface NewsResponse {
  messages?: string
  total?: number
  data: NewsArticle[]
}

export interface NewsSource {
  id: string
  name: string
  slug: string
  defaultCategory?: string
  path: string
  categories: string[]
  description: string
}

export interface CategoryOption {
  value: string
  label: string
}
