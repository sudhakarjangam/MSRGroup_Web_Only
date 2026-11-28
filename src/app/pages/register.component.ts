import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({ standalone: true, imports: [FormsModule, RouterLink], template: `
<section class="auth-card"><h1>Create account</h1><p class="muted">Create a customer account to shop and manage your cart.</p>
<form (ngSubmit)="register()"><label>Name<input name="name" [(ngModel)]="name" required maxlength="120" autocomplete="name"></label>
<label>Mobile number<input type="tel" name="mobileNumber" [(ngModel)]="mobileNumber" required autocomplete="tel" placeholder="+91 98765 43210"></label>
<label>Email (optional)<input type="email" name="email" [(ngModel)]="email" autocomplete="email"></label>
<label>Password (12+ characters)<input type="password" name="password" [(ngModel)]="password" required minlength="12" autocomplete="new-password"></label>
<label>Confirm password<input type="password" name="confirmPassword" [(ngModel)]="confirmPassword" required minlength="12" autocomplete="new-password"></label>
<label class="terms-consent"><input type="checkbox" name="acceptTerms" [(ngModel)]="acceptedTerms" required><span>I have read and agree to the <a routerLink="/terms">Terms &amp; Conditions</a>.</span></label>
@if (error) { <p class="error">{{ error }}</p> }<button class="wide" [disabled]="busy">{{ busy ? 'Creating account…' : 'Create account' }}</button></form>
<p class="muted">Already registered? <a routerLink="/login">Sign in</a></p></section>`,
styles: [`
  .terms-consent { display:flex; grid-template-columns:none; align-items:flex-start; gap:9px; font-size:12px; font-weight:400; line-height:1.6; }
  .terms-consent input { flex:0 0 auto; width:auto; margin:3px 0 0; }
  .terms-consent a { color:#713d43; text-decoration:underline; text-underline-offset:2px; }
`] })
export class RegisterComponent {
  name=''; email=''; mobileNumber=''; password=''; confirmPassword=''; error=''; busy=false; acceptedTerms=false;
  constructor(private auth: AuthService, private router: Router) {}
  register() {
    if (this.password !== this.confirmPassword) { this.error='Passwords do not match.'; return; }
    if (!this.acceptedTerms) { this.error='Please accept the Terms & Conditions to create an account.'; return; }
    this.busy=true; this.error='';
    this.auth.register({ email: this.email, mobileNumber: this.mobileNumber, displayName: this.name, password: this.password, acceptTerms: this.acceptedTerms }).subscribe({
      next: () => { this.busy=false; this.router.navigateByUrl('/'); },
      error: e => { this.busy=false; this.error=e.error?.message ?? 'Unable to complete registration.'; }
    });
  }
}
