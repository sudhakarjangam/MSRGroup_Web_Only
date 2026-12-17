import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { Product, ProductReviewsPage, ProductSizeVariant } from '../core/models';
import { StoreService } from '../core/store.service';

@Component({
  standalone: true,
  imports: [CurrencyPipe, DatePipe, DecimalPipe, FormsModule, RouterLink],
  styles: [`
    .details-layout { display:grid; grid-template-columns:minmax(0,1.1fr) minmax(320px,.9fr); gap:48px; align-items:start; }
    .gallery { display:grid; grid-template-columns:68px minmax(0,1fr); gap:12px; }
    .gallery:not(.has-thumbnails) { grid-template-columns:minmax(0,1fr); }
    .gallery:not(.has-thumbnails) .main-image { grid-column:1; }
    .main-image, .image-placeholder { width:100%; aspect-ratio:4/5; object-fit:cover; background:#eee7de; border-radius:12px; }
    .main-image { grid-column:2; }
    .thumbnail-list { display:grid; align-content:start; gap:8px; grid-column:1; grid-row:1; }
    .thumbnail { display:block; width:100%; padding:0; overflow:hidden; border:2px solid transparent; border-radius:8px; background:#eee7de; cursor:pointer; }
    .thumbnail.active { border-color:var(--wine); }
    .thumbnail img { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; }
    .image-placeholder { display:grid; grid-column:1 / -1; place-items:center; color:var(--muted); }
    .product-info { position:sticky; top:24px; }
    .product-info h1 { margin:8px 0 12px; font:500 clamp(32px,4vw,48px)/1.1 'Playfair Display',serif; }
    .category { color:var(--muted); font-size:12px; text-transform:uppercase; letter-spacing:1.4px; }
    .price { display:flex; align-items:baseline; gap:10px; margin:18px 0; font-size:24px; }
    .price del { color:var(--muted); font-size:16px; }
    .description { color:var(--muted); line-height:1.8; white-space:pre-line; }
    .size-select { margin-top:22px; }
    .stock-note { margin:8px 0 18px; color:var(--muted); font-size:13px; }
    .actions { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:18px; }
    .actions button { min-height:46px; }
    .feedback { margin-top:14px; }
    .back-link { display:inline-block; margin-bottom:22px; color:var(--wine); }
    .reviews { margin:56px 0 24px; max-width:860px; }
    .reviews h2 { font:500 30px 'Playfair Display',serif; }
    .review-summary { display:flex; align-items:center; gap:12px; margin-bottom:24px; }
    .review-summary strong { font-size:24px; }
    .review-list { display:grid; gap:18px; }
    .review { padding:18px 0; border-top:1px solid #e8e1d9; }
    .review-stars { color:#9a6a18; letter-spacing:2px; }
    .review-meta { color:var(--muted); font-size:13px; }
    .review-form { display:grid; gap:12px; margin:28px 0; max-width:560px; }
    .review-form label { display:grid; gap:7px; }
    .review-form textarea { min-height:110px; resize:vertical; }
    .review-form button, .view-more { justify-self:start; }
    @media(max-width:760px) {
      .details-layout { grid-template-columns:minmax(0,1fr); gap:24px; }
      .product-info { position:static; }
      .gallery { grid-template-columns:minmax(0,1fr); }
      .main-image { grid-column:1; }
      .thumbnail-list { grid-auto-flow:column; grid-auto-columns:64px; grid-column:1; grid-row:2; overflow-x:auto; }
    }
    @media(max-width:460px) {
      .actions { grid-template-columns:minmax(0,1fr); }
    }
  `],
  template: `
    <div class="container">
      <a class="back-link" routerLink="/">← Continue shopping</a>
      @if (loading()) {
        <p class="muted">Loading product details…</p>
      } @else if (error() && !product()) {
        <p class="error">{{error()}}</p>
      } @else if (product(); as item) {
        <div class="details-layout">
          <div class="gallery" [class.has-thumbnails]="images(item).length > 1" aria-label="Product images">
            @if (images(item).length) {
              <img class="main-image" [src]="images(item)[selectedImageIndex()]" [alt]="item.name">
              @if (images(item).length > 1) {
                <div class="thumbnail-list" aria-label="Choose a product image">
                  @for(image of images(item); track image; let i = $index) {
                    <button
                      type="button"
                      class="thumbnail"
                      [class.active]="i === selectedImageIndex()"
                      [attr.aria-label]="'Show image ' + (i + 1) + ' of ' + item.name"
                      [attr.aria-pressed]="i === selectedImageIndex()"
                      (click)="selectImage(i)">
                      <img [src]="image" alt="" loading="lazy">
                    </button>
                  }
                </div>
              }
            } @else {
              <div class="image-placeholder">No product image available</div>
            }
          </div>
          <section class="product-info">
            <span class="category">{{item.categoryName}}</span>
            <h1>{{item.name}}</h1>
            <p class="muted">SKU: {{item.sku}}</p>
            <div class="price">
              @if (selectedPrice(item) > selectedFinalCost(item)) {
                <del>{{selectedPrice(item) | currency:'INR'}}</del>
              }
              <strong>{{selectedFinalCost(item) | currency:'INR'}}</strong>
            </div>
            <p class="description">{{item.description || 'A thoughtfully selected piece for your collection.'}}</p>
            @if (item.sizeVariants.length) {
              <label class="size-select">Available size
                <select [value]="selectedVariantId()" (change)="selectSize($any($event.target).value)">
                  @for(size of item.sizeVariants; track size.id) {
                    <option [value]="size.id" [disabled]="size.stockQuantity < 1">
                      {{size.size}} — {{(size.finalCost ?? size.price ?? item.finalCost) | currency:'INR'}}{{size.stockQuantity < 1 ? ' · Sold out' : ''}}
                    </option>
                  }
                </select>
              </label>
              <p class="stock-note">{{selectedVariant()?.stockQuantity ?? 0}} available in this size</p>
            } @else {
              <p class="stock-note">Currently unavailable</p>
            }
            <div class="actions">
              <button type="button" (click)="addToCart(item)" [disabled]="busy() || selectedStock() < 1">Add to cart</button>
              <button type="button" class="secondary" (click)="buyNow(item)" [disabled]="busy() || selectedStock() < 1">Add and checkout</button>
            </div>
            @if(error()) { <p class="error feedback">{{error()}}</p> }
            @if(message()) { <p class="feedback">{{message()}} <a routerLink="/cart">View cart</a></p> }
          </section>
        </div>
        <section id="reviews" class="reviews" aria-labelledby="reviews-title">
          <h2 id="reviews-title">Customer reviews</h2>
          @if (reviewLoadError()) {
            <p class="error">{{reviewLoadError()}}</p>
          }
          @if (reviewData(); as reviews) {
            <div class="review-summary">
              <strong>{{reviews.averageRating | number:'1.1-1'}} / 5</strong>
              <span class="review-stars" role="img" [attr.aria-label]="reviews.averageRating + ' out of 5 stars'">{{stars(reviews.averageRating)}}</span>
              <span class="muted">{{reviews.totalReviews}} {{reviews.totalReviews === 1 ? 'review' : 'reviews'}}</span>
            </div>
            <div class="review-list">
              @for (review of reviews.items; track review.id) {
                <article class="review">
                  <div class="review-stars" role="img" [attr.aria-label]="review.rating + ' out of 5 stars'">{{stars(review.rating)}}</div>
                  <p>{{review.comment}}</p>
                  <div class="review-meta">{{review.customerName}} · {{review.createdUtc | date:'mediumDate'}}</div>
                </article>
              } @empty {
                <p class="muted">No reviews yet.</p>
              }
            </div>
            @if (reviews.hasMore) {
              <button type="button" class="secondary view-more" (click)="viewMoreReviews()" [disabled]="loadingMoreReviews">
                {{loadingMoreReviews ? 'Loading…' : 'View more'}}
              </button>
              @if (reviewMoreError()) { <p class="error feedback">{{reviewMoreError()}}</p> }
            }
          } @else if (reviewsLoading()) {
            <p class="muted">Loading reviews…</p>
          }
          @if (isAuthenticated && (feedbackRequested || reviewData()?.canReview)) {
            <form class="review-form" (ngSubmit)="saveReview()">
              <h3>{{reviewData()?.myReview ? 'Update your review' : 'Write a review'}}</h3>
              <label>Rating
                <select [(ngModel)]="reviewRating" name="reviewRating" [disabled]="reviewsLoading() || reviewSaving" required>
                  @for (rating of ratingOptions; track rating) {
                    <option [ngValue]="rating">{{rating}} {{rating === 1 ? 'star' : 'stars'}}</option>
                  }
                </select>
              </label>
              <label>Your review
                <textarea [(ngModel)]="reviewComment" name="reviewComment" maxlength="2000" [disabled]="reviewsLoading() || reviewSaving" required></textarea>
              </label>
              <button type="submit" [disabled]="reviewsLoading() || reviewSaving">
                {{reviewSaving ? 'Saving…' : (reviewData()?.myReview ? 'Update review' : 'Submit review')}}
              </button>
              @if (reviewMessage()) { <p class="feedback">{{reviewMessage()}}</p> }
              @if (reviewSaveError()) { <p class="error feedback">{{reviewSaveError()}}</p> }
            </form>
          } @else if (!isAuthenticated) {
            <p><a routerLink="/login">Sign in</a> to write a review after this product is delivered.</p>
          } @else if (isCustomer && !reviewData()?.canReview && !reviewLoadError()) {
            <p class="muted">Reviews are available after this product is delivered.</p>
          }
        </section>
      }
    </div>
  `
})
export class ProductDetailsComponent implements OnInit {
  product = signal<Product | null>(null);
  loading = signal(true);
  busy = signal(false);
  error = signal('');
  message = signal('');
  selectedImageIndex = signal(0);
  selectedVariantId = signal('');
  reviewData = signal<ProductReviewsPage | null>(null);
  reviewsLoading = signal(true);
  loadingMoreReviews = false;
  reviewLoadError = signal('');
  reviewMoreError = signal('');
  reviewSaveError = signal('');
  reviewMessage = signal('');
  reviewSaving = false;
  reviewRating = 5;
  reviewComment = '';
  feedbackRequested = false;
  readonly ratingOptions = [5, 4, 3, 2, 1];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: StoreService,
    private auth: AuthService
  ) {}

  get isAuthenticated(): boolean { return this.auth.isAuthenticated; }
  get isCustomer(): boolean { return this.auth.currentUser()?.role === 'Customer'; }

  ngOnInit() {
    this.feedbackRequested = this.route.snapshot.queryParamMap.get('feedback') === 'true';
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set('Product not found.');
      this.loading.set(false);
      return;
    }
    this.store.product(id).subscribe({
      next: product => {
        this.product.set(product);
        const variant = product.sizeVariants?.find(size => size.stockQuantity > 0) ?? product.sizeVariants?.[0];
        this.selectedVariantId.set(variant?.id ?? '');
        this.loading.set(false);
        this.loadReviewsAfterSessionRestore(product.id);
        if (this.route.snapshot.queryParamMap.get('feedback') === 'true') {
          setTimeout(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 800);
        }
      },
      error: () => {
        this.error.set('Unable to load this product. It may no longer be available.');
        this.loading.set(false);
      }
    });
  }

  images(product: Product): string[] {
    return product.imageUrls?.length ? product.imageUrls : (product.imageUrl ? [product.imageUrl] : []);
  }

  selectImage(index: number) {
    this.selectedImageIndex.set(index);
  }

  selectedVariant(): ProductSizeVariant | undefined {
    return this.product()?.sizeVariants?.find(size => size.id === this.selectedVariantId());
  }

  selectedStock(): number {
    return this.selectedVariant()?.stockQuantity ?? 0;
  }

  selectedPrice(product: Product): number {
    return this.selectedVariant()?.price ?? product.price;
  }

  selectedFinalCost(product: Product): number {
    return this.selectedVariant()?.finalCost ?? product.finalCost;
  }

  selectSize(id: string) {
    this.selectedVariantId.set(id);
    this.message.set('');
    this.error.set('');
  }

  stars(rating: number): string {
    const rounded = Math.round(rating);
    return `${'★'.repeat(rounded)}${'☆'.repeat(5 - rounded)}`;
  }

  viewMoreReviews() {
    const productId = this.product()?.id;
    if (!productId || this.loadingMoreReviews) return;
    this.loadReviews(productId, false);
  }

  saveReview() {
    const productId = this.product()?.id;
    if (!productId || this.reviewSaving) return;
    const comment = this.reviewComment.trim();
    if (!comment) {
      this.reviewSaveError.set('Please enter feedback before submitting.');
      return;
    }
    this.reviewSaving = true;
    this.reviewSaveError.set('');
    this.reviewMessage.set('');
    this.store.saveProductReview(productId, { rating: this.reviewRating, comment }).subscribe({
      next: () => {
        this.reviewSaving = false;
        this.reviewMessage.set('Your review has been saved.');
        this.loadReviews(productId);
      },
      error: (e: HttpErrorResponse) => {
        this.reviewSaving = false;
        this.reviewSaveError.set(this.reviewSaveErrorMessage(e));
      }
    });
  }

  private reviewSaveErrorMessage(error: HttpErrorResponse): string {
    const responseMessage = typeof error.error === 'string'
      ? error.error
      : error.error?.message ?? (error.status < 500 ? error.error?.detail : null);
    if (responseMessage) return responseMessage;
    if (error.status === 0) return 'Could not reach the store. Check your connection and try again.';
    if (error.status === 401) return 'Your session has expired. Sign in again, then retry your feedback.';
    if (error.status === 403) return 'Please sign in with a customer account to submit feedback.';
    if (error.status === 404) return 'This product is no longer available for feedback.';
    if (error.status === 409) return 'Feedback is available after this item is delivered.';
    return `Unable to save your review (server returned ${error.status}). Please try again.`;
  }

  private loadReviewsAfterSessionRestore(productId: string) {
    if (this.isAuthenticated) {
      this.loadReviews(productId);
      return;
    }

    this.auth.refresh().subscribe({
      next: () => this.loadReviews(productId),
      error: () => this.loadReviews(productId)
    });
  }

  private loadReviews(productId: string, reset = true) {
    const page = reset ? 1 : (this.reviewData()?.page ?? 1) + 1;
    if (reset) {
      this.reviewsLoading.set(true);
      this.reviewLoadError.set('');
      this.reviewMoreError.set('');
    } else {
      this.loadingMoreReviews = true;
      this.reviewMoreError.set('');
    }
    this.store.productReviews(productId, page).subscribe({
      next: response => {
        const items = reset ? response.items : [...(this.reviewData()?.items ?? []), ...response.items];
        this.reviewData.set({ ...response, items });
        if (reset) {
          this.reviewRating = response.myReview?.rating ?? 5;
          this.reviewComment = response.myReview?.comment ?? '';
        }
        this.reviewsLoading.set(false);
        this.loadingMoreReviews = false;
      },
      error: () => {
        this.reviewsLoading.set(false);
        this.loadingMoreReviews = false;
        if (reset) this.reviewLoadError.set('Unable to load customer reviews.');
        else this.reviewMoreError.set('Unable to load additional reviews.');
      }
    });
  }

  addToCart(product: Product) {
    this.addSelectedToCart(product, false);
  }

  buyNow(product: Product) {
    this.addSelectedToCart(product, true);
  }

  private addSelectedToCart(product: Product, checkout: boolean) {
    const variantId = this.selectedVariantId();
    if (!this.auth.isAuthenticated) {
      this.error.set('Please log in before adding products to your cart.');
      return;
    }
    if (!variantId || this.selectedStock() < 1) {
      this.error.set('Select an available size.');
      return;
    }

    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    this.store.addToCart(product.id, variantId).subscribe({
      next: () => {
        this.busy.set(false);
        if (checkout) {
          this.router.navigateByUrl('/checkout');
          return;
        }
        this.message.set('Added to your cart.');
      },
      error: e => {
        this.busy.set(false);
        this.error.set(e.error?.message ?? 'Unable to add this product.');
      }
    });
  }
}
