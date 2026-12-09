import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="policy-page">
      <header class="policy-heading">
        <p class="eyebrow">MSR WEARS</p>
        <h1>Refund <em>Policy</em></h1>
        <p>Please review the steps and conditions below if something is not right with your order.</p>
      </header>

      <div class="policy-content">
        <section>
          <h2>When to request a refund</h2>
          <p>Contact us within one week of receiving your order if it does not match what you ordered or if an item is missing from the order.</p>
        </section>

        <section>
          <h2>Item condition</h2>
          <p>Any item being returned must be unworn and unaltered, with its original seal intact. Items that have been worn or altered, or whose seal has been tampered with, are not eligible for a refund.</p>
        </section>

        <section>
          <h2>How to request help</h2>
          <p>Email <a href="mailto:business@msrwears.in">business@msrwears.in</a> or use our <a routerLink="/contact">Contact Us page</a>. Include your order number and explain what is missing or different so our team can review your request and share the next steps.</p>
        </section>

        <section>
          <h2>Return shipping</h2>
          <p>For an approved return, MSR Wears will bear the return shipping cost. Please wait for our team to provide return instructions before sending an item back.</p>
        </section>

        <section>
          <h2>Refund processing</h2>
          <p>Approved refunds are processed within three working days. Refunds are sent to a bank account provided by the customer. For Cash on Delivery orders, please provide your bank account details when contacting us about an approved refund.</p>
        </section>

        <section>
          <h2>Need assistance?</h2>
          <p>If you have a question about an order or this policy, <a routerLink="/contact">get in touch with our team</a>.</p>
        </section>
      </div>
    </article>
  `,
  styles: [`
    .policy-page { max-width: 900px; margin: 0 auto; padding: 64px 24px 88px; }
    .policy-heading { margin-bottom: 42px; text-align: center; }
    .eyebrow { color: #876b5e; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
    .policy-heading h1 { margin: 12px 0; color: #382b27; font: 500 clamp(40px, 7vw, 60px)/1.1 'Playfair Display', serif; }
    .policy-heading h1 em { color: #713d43; font-weight: 500; }
    .policy-heading > p:last-child { color: #75685e; font-size: 14px; line-height: 1.8; }
    .policy-content { padding: 36px 42px; border: 1px solid #e9e1d7; border-radius: 18px; background: #fbf9f5; }
    .policy-content section + section { margin-top: 28px; padding-top: 24px; border-top: 1px solid #e9e1d7; }
    .policy-content h2 { margin: 0 0 10px; color: #382b27; font: 500 21px 'Playfair Display', serif; }
    .policy-content p { margin: 0; color: #75685e; font-size: 14px; line-height: 1.9; }
    .policy-content a { color: #713d43; text-decoration: underline; text-underline-offset: 3px; }
    .policy-content a:hover { color: #522d32; }
    @media (max-width: 650px) {
      .policy-page { padding: 44px 16px 60px; }
      .policy-heading { margin-bottom: 28px; }
      .policy-content { padding: 26px 20px; }
      .policy-content h2 { font-size: 19px; }
      .policy-content p { font-size: 13px; }
    }
  `]
})
export class RefundPolicyComponent {}
