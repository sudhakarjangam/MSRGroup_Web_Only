import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="terms-page">
      <header class="terms-heading">
        <p class="eyebrow">MSR WEARS</p>
        <h1>Terms &amp; <em>Conditions</em></h1>
        <p>Version 1.0 · Please read these terms before using our website or placing an order.</p>
      </header>

      <div class="terms-content">
        <section>
          <h2>1. Using our website</h2>
          <p>By accessing or using this website, you agree to these terms. If you do not agree, please do not use the website. You must provide accurate information when creating an account or placing an order and keep your account credentials secure.</p>
        </section>

        <section>
          <h2>2. Products, prices and availability</h2>
          <p>We aim to display product descriptions, images, prices and availability accurately. Colors and appearance may vary by screen and lighting. Products are subject to availability. We may correct listing errors or update product details and prices; the price and charges presented during checkout apply to your order.</p>
        </section>

        <section>
          <h2>3. Orders and payment</h2>
          <p>Submitting an order is a request to purchase the selected products. An order is subject to availability, successful payment where applicable, and confirmation by MSR Wears. We may decline or cancel an order where necessary, including for an item being unavailable, a pricing or listing error, suspected misuse, or a payment issue. If a payment has already been collected for a cancelled order, any applicable refund will be handled in accordance with applicable law and the payment provider's process.</p>
        </section>

        <section>
          <h2>4. Delivery, cancellations and returns</h2>
          <p>Delivery options, charges and any estimated timelines will be shown during checkout when available. Timelines are estimates and may be affected by circumstances outside our control. Any cancellation, return, exchange or refund is subject to the policy communicated for the relevant order and applicable consumer rights. Contact us if you need help with an order.</p>
        </section>

        <section>
          <h2>5. Acceptable use and website content</h2>
          <p>Do not misuse the website, interfere with its operation, attempt unauthorized access, or use it for unlawful purposes. Website text, branding, images and other content belong to MSR Wears or their respective rights holders and may not be copied or used commercially without permission.</p>
        </section>

        <section>
          <h2>6. Website availability and liability</h2>
          <p>We work to keep the website available and information accurate, but do not guarantee uninterrupted access or that the website will always be error-free. Nothing in these terms limits any rights or remedies that cannot legally be excluded. To the extent permitted by law, MSR Wears is not responsible for indirect losses arising from use of the website.</p>
        </section>

        <section>
          <h2>7. Changes to these terms</h2>
          <p>We may update these terms from time to time. The current version will be posted on this page. Continued use of the website after an update means you accept the revised terms.</p>
        </section>

        <section>
          <h2>8. Contact</h2>
          <p>For questions about these terms or an order, email <a href="mailto:business@msrwears.in">business@msrwears.in</a> or visit our <a routerLink="/contact">Contact Us page</a>.</p>
        </section>
      </div>
    </article>
  `,
  styles: [`
    .terms-page { max-width: 900px; margin: 0 auto; padding: 64px 24px 88px; }
    .terms-heading { margin-bottom: 42px; text-align: center; }
    .eyebrow { color: #876b5e; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
    .terms-heading h1 { margin: 12px 0; color: #382b27; font: 500 clamp(40px, 7vw, 60px)/1.1 'Playfair Display', serif; }
    .terms-heading h1 em { color: #713d43; font-weight: 500; }
    .terms-heading > p:last-child { color: #75685e; font-size: 14px; line-height: 1.8; }
    .terms-content { padding: 36px 42px; border: 1px solid #e9e1d7; border-radius: 18px; background: #fbf9f5; }
    .terms-content section + section { margin-top: 28px; padding-top: 24px; border-top: 1px solid #e9e1d7; }
    .terms-content h2 { margin: 0 0 10px; color: #382b27; font: 500 21px 'Playfair Display', serif; }
    .terms-content p { margin: 0; color: #75685e; font-size: 14px; line-height: 1.9; }
    .terms-content a { color: #713d43; text-decoration: underline; text-underline-offset: 3px; }
    .terms-content a:hover { color: #522d32; }
    @media (max-width: 650px) {
      .terms-page { padding: 44px 16px 60px; }
      .terms-heading { margin-bottom: 28px; }
      .terms-content { padding: 26px 20px; }
      .terms-content h2 { font-size: 19px; }
      .terms-content p { font-size: 13px; }
    }
  `]
})
export class TermsComponent {}
