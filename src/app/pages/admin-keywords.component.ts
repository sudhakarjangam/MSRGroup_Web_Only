import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Keyword } from '../core/models';
import { StoreService } from '../core/store.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  styles: [`
    .keyword-list { display:grid; gap:10px; }
    .keyword-row { display:flex; justify-content:space-between; align-items:center; gap:16px; padding:12px 14px; border:1px solid var(--line); border-radius:9px; }
    .keyword-form { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:end; gap:12px; margin-bottom:18px; }
    @media(max-width:560px) { .keyword-form { grid-template-columns:1fr; } }
  `],
  template: `
    <div class="container">
      <header class="section-head">
        <div><h1>Product keywords</h1><p class="muted">Manage the saved keywords available for product size options.</p></div>
        <a class="button secondary" routerLink="/admin">Back to dashboard</a>
      </header>
      <form class="panel keyword-form" (ngSubmit)="addKeyword()">
        <label>Keyword<input name="keyword" [(ngModel)]="newKeyword" maxlength="80" required></label>
        <button [disabled]="saving || !newKeyword.trim()">Add keyword</button>
      </form>
      @if(error()) { <p class="error" role="alert">{{error()}}</p> }
      <section class="panel keyword-list" aria-label="Saved keywords">
        @for(keyword of keywords(); track keyword.id) {
          <div class="keyword-row">
            <span>{{keyword.name}}</span>
            <button type="button" class="danger small" [disabled]="deletingId() === keyword.id" (click)="deleteKeyword(keyword)">
              {{deletingId() === keyword.id ? 'Deleting…' : 'Delete'}}
            </button>
          </div>
        } @empty {
          @if(loading()) { <p class="muted" role="status">Loading keywords…</p> }
          @else { <p class="muted">No saved keywords yet.</p> }
        }
      </section>
    </div>
  `
})
export class AdminKeywordsComponent implements OnInit {
  keywords = signal<Keyword[]>([]);
  loading = signal(true);
  saving = false;
  deletingId = signal('');
  error = signal('');
  newKeyword = '';

  constructor(private store: StoreService) {}

  ngOnInit() {
    this.load();
  }

  private load() {
    this.loading.set(true);
    this.store.keywords().subscribe({
      next: keywords => {
        this.keywords.set(keywords);
        this.loading.set(false);
        this.error.set('');
      },
      error: response => {
        this.loading.set(false);
        this.error.set(response.error?.message ?? 'Could not load saved keywords.');
      }
    });
  }

  addKeyword() {
    const name = this.newKeyword.trim();
    if (!name || this.saving) return;
    this.saving = true;
    this.error.set('');
    this.store.createKeyword(name).subscribe({
      next: keyword => {
        this.keywords.set([...this.keywords(), keyword].sort((a, b) => a.name.localeCompare(b.name)));
        this.newKeyword = '';
        this.saving = false;
      },
      error: response => {
        this.saving = false;
        this.error.set(response.error?.message ?? 'Could not save keyword.');
      }
    });
  }

  deleteKeyword(keyword: Keyword) {
    if (this.deletingId() || !confirm(`Delete the keyword "${keyword.name}"?`)) return;
    this.deletingId.set(keyword.id);
    this.error.set('');
    this.store.deleteKeyword(keyword.id).subscribe({
      next: () => {
        this.keywords.set(this.keywords().filter(item => item.id !== keyword.id));
        this.deletingId.set('');
      },
      error: response => {
        this.deletingId.set('');
        this.error.set(response.error?.message ?? 'Could not delete keyword.');
      }
    });
  }
}
