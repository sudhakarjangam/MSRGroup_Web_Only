import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { CaptchaChallenge, CaptchaPurpose, CaptchaService } from '../core/captcha.service';

export interface CaptchaAttempt { challengeId: string; answer: string; }

@Component({
  selector: 'app-captcha-challenge',
  standalone: true,
  template: `
    <section class="captcha-check" aria-label="Security check">
      <div class="captcha-heading">
        <strong>Security check</strong>
        <button type="button" class="refresh-button" (click)="refresh()" [disabled]="loading">
          {{loading ? 'Loading…' : 'Refresh image'}}
        </button>
      </div>
      @if (challenge) {
        <img class="captcha-image" [src]="imageUrl" alt="CAPTCHA image. Enter the six characters shown.">
        <label class="captcha-question">
          Type the six characters shown
          <input type="text" name="captchaAnswer" [value]="answer"
            (input)="answerChanged($any($event.target).value)" inputmode="text" autocomplete="off"
            autocapitalize="characters" spellcheck="false" maxlength="6"
            aria-label="Enter the six characters shown in the CAPTCHA image" required>
        </label>
      } @else if (loading) {
        <p class="captcha-status" role="status">Loading CAPTCHA image…</p>
      }
      @if (error) { <p class="captcha-error" role="alert">{{error}}</p> }
    </section>
  `,
  styles: [`
    .captcha-check { display:grid; gap:10px; padding:13px 14px; border:1px solid #e8dfd5; border-radius:10px; background:#fbf9f5; }
    .captcha-heading { display:flex; align-items:center; justify-content:space-between; gap:12px; color:#463633; font-size:13px; }
    .refresh-button { padding:5px 8px; border:0; background:transparent; color:#713d43; font-size:12px; text-decoration:underline; text-underline-offset:2px; }
    .refresh-button:disabled { opacity:.6; }
    .captcha-image { display:block; width:100%; max-width:280px; height:auto; border:1px solid #ded2c6; border-radius:8px; }
    .captcha-question { display:grid; gap:7px; color:#75685e; font-size:13px; }
    .captcha-status, .captcha-error { margin:0; font-size:12px; }
    .captcha-status { color:#75685e; }
    .captcha-error { color:#9c3d3d; }
  `]
})
export class CaptchaChallengeComponent implements OnInit, OnDestroy {
  @Input({ required: true }) purpose!: CaptchaPurpose;
  @Output() attemptChange = new EventEmitter<CaptchaAttempt | null>();

  challenge: CaptchaChallenge | null = null;
  imageUrl = '';
  answer = '';
  error = '';
  loading = false;
  private imageObjectUrl = '';

  constructor(private captchaService: CaptchaService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.revokeImageUrl();
    this.challenge = null;
    this.imageUrl = '';
    this.answer = '';
    this.error = '';
    this.loading = true;
    this.attemptChange.emit(null);
    this.captchaService.createChallenge(this.purpose).subscribe({
      next: challenge => {
        this.challenge = challenge;
        this.imageObjectUrl = URL.createObjectURL(new Blob([challenge.imageSvg], { type: 'image/svg+xml' }));
        this.imageUrl = this.imageObjectUrl;
        this.loading = false;
        this.emitAttempt();
      },
      error: () => {
        this.loading = false;
        this.error = 'Could not load CAPTCHA image. Please try again.';
      }
    });
  }

  answerChanged(answer: string) {
    this.answer = answer.toUpperCase();
    this.emitAttempt();
  }

  ngOnDestroy() {
    this.revokeImageUrl();
  }

  private revokeImageUrl() {
    if (!this.imageObjectUrl) return;
    URL.revokeObjectURL(this.imageObjectUrl);
    this.imageObjectUrl = '';
  }

  private emitAttempt() {
    if (!this.challenge) {
      this.attemptChange.emit(null);
      return;
    }
    this.attemptChange.emit({ challengeId: this.challenge.id, answer: this.answer });
  }
}
