import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { NewsArticle, NewsResponse } from './news-interface';
import { News_API } from './news-API';

@Service()
export class NewsService {
  private http = inject(HttpClient);

  News = signal<NewsArticle[]>([]);
  getNews(news: string, page?: string | null): Observable<NewsResponse> {
    const url = `https://newsdata.io/api/1/latest?apikey=${News_API.newsApiKey}&language=en&category=${news}${page ? `&page=${page}` : ''}`;
    return this.http.get<NewsResponse>(url).pipe(
      map((data) => ({
        ...data,
        results: data.results.filter(
          (item) => !!item.image_url?.trim() && !!item.title?.trim() && !!item.description?.trim(),
        ),
      })),
      tap((data) => this.News.set(data.results)),
    );
  }
}
