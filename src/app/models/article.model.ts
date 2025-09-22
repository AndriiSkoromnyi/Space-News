export interface Article {
  id: number | string;
  title: string;
  summary: string;
  published_at: string;
  image_url?: string;
  url: string;
  news_site: string;
}

export interface ArticleResponse {
  count: number;
  next?: string;
  previous?: string;
  results: Article[];
}

export interface FilteredArticle extends Article {
  highlightedTitle?: string;
  highlightedSummary?: string;
  matchScore?: number;
}
