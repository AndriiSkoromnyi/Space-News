import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, catchError, of } from 'rxjs';
import { Article, ArticleResponse, FilteredArticle } from '../models/article.model';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private readonly API_URL = 'https://api.spaceflightnewsapi.net/v4/articles';
  private articlesSubject = new BehaviorSubject<Article[]>([]);
  private filteredArticlesSubject = new BehaviorSubject<FilteredArticle[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private searchQuerySubject = new BehaviorSubject<string>('');

  public articles$ = this.articlesSubject.asObservable();
  public filteredArticles$ = this.filteredArticlesSubject.asObservable();
  public loading$ = this.loadingSubject.asObservable();
  public searchQuery$ = this.searchQuerySubject.asObservable();

  constructor(private http: HttpClient) {}

  loadArticles(limit: number = 20, offset: number = 0): Observable<Article[]> {
    this.loadingSubject.next(true);
    const url = `${this.API_URL}?limit=${limit}&offset=${offset}`;
    console.log('Loading articles from:', url);

    return this.http.get<ArticleResponse>(url).pipe(
      map(response => {
        console.log('API Response:', response);
        const newArticles = response.results || [];
        console.log('New articles loaded:', newArticles.length);

        if (offset === 0) {
          this.articlesSubject.next(newArticles);
          this.filteredArticlesSubject.next(newArticles);
        } else {
          const currentArticles = this.articlesSubject.value;
          const allArticles = [...currentArticles, ...newArticles];
          this.articlesSubject.next(allArticles);
          this.filteredArticlesSubject.next(allArticles);
        }

        this.loadingSubject.next(false);
        return newArticles;
      }),
      catchError(error => {
        console.error('Error loading articles:', error);
        this.loadingSubject.next(false);
        return of([]);
      })
    );
  }

  searchArticles(query: string): void {
    this.searchQuerySubject.next(query);

    if (!query.trim()) {
      this.filteredArticlesSubject.next(this.articlesSubject.value);
      return;
    }

    const keywords = query.toLowerCase().split(' ').filter(word => word.length > 0);
    const articles = this.articlesSubject.value;

    const filteredArticles: FilteredArticle[] = articles
      .map(article => this.calculateMatchScore(article, keywords))
      .filter(article => article.matchScore! > 0)
      .sort((a, b) => b.matchScore! - a.matchScore!);

    this.filteredArticlesSubject.next(filteredArticles);
  }

  private calculateMatchScore(article: Article, keywords: string[]): FilteredArticle {
    let score = 0;
    let highlightedTitle = article.title;
    let highlightedSummary = article.summary;

    keywords.forEach(keyword => {
      if (keyword.length < 2) return;

      const regex = new RegExp(`(${keyword})`, 'gi');


      if (article.title.toLowerCase().includes(keyword)) {
        score += 10;
        highlightedTitle = highlightedTitle.replace(regex, '<mark>$1</mark>');
      }

      if (article.summary.toLowerCase().includes(keyword)) {
        score += 5;
        highlightedSummary = highlightedSummary.replace(regex, '<mark>$1</mark>');
      }
    });

    return {
      ...article,
      matchScore: score,
      highlightedTitle: score > 0 ? highlightedTitle : article.title,
      highlightedSummary: score > 0 ? highlightedSummary : article.summary
    };
  }

  getArticleById(id: string): Observable<Article | undefined> {
    return this.articles$.pipe(
      map(articles => {
        console.log('Looking for article with ID:', id);
        console.log('Available articles:', articles.length);
        const article = articles.find(article => String(article.id) === String(id));
        console.log('Found article:', article);
        return article;
      })
    );
  }
}
