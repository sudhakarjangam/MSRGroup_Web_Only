import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="contact-page">
      <header class="contact-heading">
        <p class="eyebrow">WE'RE HERE TO HELP</p>
        <h1>Contact <em>Us</em></h1>
        <p>Questions about an order or need help choosing something? Get in touch with our team.</p>
      </header>

      <div class="contact-grid">
        <article class="contact-card">
          <p class="card-label">CALL US</p>
          <h2>Speak with our team</h2>
          <p>We're happy to help with your questions.</p>
          <ul>
            <li><a href="tel:9959197580">99591 97580</a></li>
            <li><a href="tel:9948843878">99488 43878</a></li>
            <li><a href="tel:9030004272">90300 04272</a></li>
          </ul>
        </article>

        <article class="contact-card">
          <p class="card-label">EMAIL US</p>
          <h2>Send us a message</h2>
          <p>For order and product enquiries, email us and we'll get back to you.</p>
          <a class="contact-link" href="mailto:business@msrwears.in">business@msrwears.in</a>
        </article>

        <article class="contact-card address-card">
          <p class="card-label">VISIT US</p>
          <h2>Our address</h2>
          <address>
            32-5-2, F.No. 303, Sivaram Towers<br>
            Prajashakthi Nagar<br>
            Vijayawada - 520010<br>
            Andhra Pradesh, India
          </address>
          <a class="contact-link" href="https://www.google.com/maps/search/?api=1&amp;query=32-5-2%2C+Sivaram+Towers%2C+Prajashakthi+Nagar%2C+Vijayawada+520010%2C+Andhra+Pradesh%2C+India" target="_blank" rel="noopener noreferrer">View on Google Maps</a>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .contact-page { max-width: 1120px; margin: 0 auto; padding: 72px 24px 88px; }
    .contact-heading { max-width: 620px; margin: 0 auto 42px; text-align: center; }
    .eyebrow, .card-label { color: #876b5e; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
    .contact-heading h1 { margin: 12px 0; color: #382b27; font: 500 clamp(42px, 7vw, 64px)/1.1 'Playfair Display', serif; }
    .contact-heading h1 em { color: #713d43; font-weight: 500; }
    .contact-heading > p:last-child, .contact-card > p:not(.card-label) { color: #75685e; font-size: 14px; line-height: 1.8; }
    .contact-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .contact-card { min-width: 0; padding: 28px; border: 1px solid #e9e1d7; border-radius: 18px; background: #fbf9f5; }
    .card-label { margin: 0 0 15px; }
    .contact-card h2 { margin: 0 0 10px; color: #382b27; font: 500 24px 'Playfair Display', serif; }
    .contact-card > p:not(.card-label) { min-height: 50px; margin: 0 0 18px; font-size: 13px; }
    .contact-card ul { display: grid; gap: 9px; margin: 0; padding: 0; list-style: none; }
    .contact-card a { color: #713d43; font-size: 14px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
    .contact-card a:hover { color: #522d32; }
    .contact-card address { margin: 0 0 20px; color: #75685e; font-size: 14px; font-style: normal; line-height: 1.8; }
    .contact-link { display: inline-block; }
    @media (max-width: 760px) {
      .contact-page { padding: 48px 18px 64px; }
      .contact-grid { grid-template-columns: 1fr; }
      .contact-card > p:not(.card-label) { min-height: 0; }
    }
  `]
})
export class ContactComponent {}
