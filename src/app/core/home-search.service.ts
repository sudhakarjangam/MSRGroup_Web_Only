import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { Product } from './models';

export type SearchSuggestion = { kind: 'product'; id: string; label: string; detail: string };

@Injectable({ providedIn: 'root' })
export class HomeSearchService {
  readonly query = signal('');
  readonly pendingSuggestion = signal<SearchSuggestion | null>(null);
  private readonly queryChanges = new Subject<string>();
  readonly changes = this.queryChanges.asObservable();
  private readonly suggestionSelections = new Subject<SearchSuggestion>();
  readonly selections = this.suggestionSelections.asObservable();

  setQuery(query: string) {
    if (query === this.query()) return;
    this.query.set(query);
    this.queryChanges.next(query);
  }

  selectSuggestion(suggestion: SearchSuggestion) {
    this.pendingSuggestion.set(suggestion);
    this.suggestionSelections.next(suggestion);
  }

  consumePendingSuggestion() {
    const suggestion = this.pendingSuggestion();
    this.pendingSuggestion.set(null);
    return suggestion;
  }

  static productSuggestion(product: Product): SearchSuggestion {
    const keywords = [...new Set(product.sizeVariants.flatMap(variant => variant.keywords?.map(keyword => keyword.name) ?? []))].join(', ');
    return { kind: 'product', id: product.id, label: product.name, detail: keywords || product.categoryName };
  }
}
