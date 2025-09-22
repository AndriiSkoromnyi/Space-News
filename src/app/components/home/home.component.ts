import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';

import { NewsService } from '../../services/news.service';
import { FilteredArticle } from '../../models/article.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    FormsModule,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  articles$: Observable<FilteredArticle[]>;
  loading$: Observable<boolean>;
  searchQuery = '';
  private currentOffset = 0;

  constructor(
    private newsService: NewsService,
    private router: Router
  ) {
    this.articles$ = this.newsService.filteredArticles$;
    this.loading$ = this.newsService.loading$;
  }

  ngOnInit(): void {
    this.newsService.loadArticles(20, 0).subscribe();
  }

  loadMoreArticles(): void {
    this.currentOffset += 20;
    this.newsService.loadArticles(20, this.currentOffset).subscribe();
  }

  onSearchChange(): void {
    this.currentOffset = 0; // Сбрасываем offset при поиске
    this.newsService.searchArticles(this.searchQuery);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.currentOffset = 0;
    this.newsService.searchArticles('');
    this.newsService.loadArticles(20, 0).subscribe();
  }

  onArticleClick(article: FilteredArticle): void {
    console.log('Navigating to article:', article.id);
    this.router.navigate(['/article', String(article.id)]);
  }

  getArticleCount(): Observable<number> {
    return this.articles$.pipe(
      map(articles => articles.length)
    );
  }
}
