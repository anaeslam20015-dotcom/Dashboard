import { Component, computed, inject, signal } from '@angular/core';
import { NewsService } from './core/news-service';
import { NewsArticle, NewsResponse } from './core/news-interface';
import { CardModule } from 'primeng/card';
import { DatePipe } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';


@Component({
  imports: [
    CardModule,
    DatePipe,
    ProgressSpinnerModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    FormsModule,
    ButtonModule,
  ],
  selector: 'app-news',
  styleUrl: './news.css',
  templateUrl: './news.html',
})
export class News {
  newsService = inject(NewsService);
  news = signal<NewsArticle[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  selectedNews = '';
  nextPage = signal<string | null>(null);
  searchText = signal<string>('');
  btnLoading = signal<boolean>(false);

  load() {
    this.btnLoading.set(true);
    setTimeout(() => {
      this.btnLoading.set(false);
    }, 2000);
  }

  quickNews = [
    { label: 'Top News', value: 'top' },
    { label: 'World', value: 'world' },
    { label: 'Business', value: 'business' },
    { label: 'Technology', value: 'technology' },
    { label: 'Sports', value: 'sports' },
    { label: 'Politics', value: 'politics' },
    { label: 'Entertainment', value: 'entertainment' },
    { label: 'Health', value: 'health' },
    { label: 'Science', value: 'science' },
  ];

  ngOnInit(): void {
    this.loadNews('top');
  }

  loadNews(news: string): void {
    if (!news.trim()) return;
    this.selectedNews = news;
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.newsService.getNews(news).subscribe({
      next: (data) => {
        this.news.set(data.results);
        this.nextPage.set(data.nextPage);
        console.log(data.nextPage);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Failed to load data. Please check your connection and try again.');
        this.isLoading.set(false);
        console.log(error.message)
      },
    });
  }

  filteredNews = computed(() => {
    const search = this.searchText().toLowerCase().trim();
    return this.news().filter(
      (item) =>
        item.title?.toLowerCase().includes(search) ||
        item.description?.toLowerCase().includes(search) ||
        item.source_name?.toLowerCase().includes(search),
    );
  });

  loadMore() {
    if (!this.nextPage()) return;

    this.newsService.getNews(this.selectedNews, this.nextPage()).subscribe({
      next: (data) => {
        this.news.update((curr) => [...curr, ...data.results]);
        this.nextPage.set(data.nextPage);
      },
      error: (error) => {
        console.log(error.message);
      },
    });
  }
}
