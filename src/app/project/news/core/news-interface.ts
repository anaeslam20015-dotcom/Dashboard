export interface NewsResponse {
  status: string;
  totalResults: number;
  results: NewsArticle[];
  nextPage: string | null;
}

export interface NewsArticle {
  article_id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  link: string;
  pubDate: string;
  source_name: string;
  source_icon: string;
  category: string[];
}
