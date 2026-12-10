import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="about-page">
      <header class="about-heading">
        <p class="eyebrow">MSR WEARS</p>
        <h1>Made for the moments <em>that matter</em></h1>
        <p>Clothing should feel like you. We bring together thoughtfully chosen styles for everyday life and the occasions worth remembering.</p>
      </header>

      <section class="brand-story">
        <div class="story-mark" aria-hidden="true">MSR</div>
        <div>
          <p class="eyebrow">OUR STORY</p>
          <h2>Craft. Comfort. Character.</h2>
          <p>Based in Vijayawada, MSR Wears is built around a simple idea: finding something you love to wear should feel easy. Our collection is selected with an eye for considered details, comfort, and personal style.</p>
          <p>Whether you are choosing something for an ordinary day or a special moment, we hope you find a piece that feels right for you.</p>
        </div>
      </section>

      <section class="about-contact">
        <div>
          <p class="eyebrow">WE'RE HERE TO HELP</p>
          <h2>Good service is part of what we wear.</h2>
          <p>Need help with an order or have a question about our collection? Our team would be happy to hear from you.</p>
        </div>
        <a routerLink="/contact">Get in touch <span aria-hidden="true">→</span></a>
      </section>
    </article>
  `,
  styles: [`
    .about-page { max-width: 1080px; margin: 0 auto; padding: 72px 24px 88px; }
    .about-heading { max-width: 760px; margin: 0 auto 54px; text-align: center; }
    .eyebrow { color: #876b5e; font-size: 10px; font-weight: 700; letter-spacing: 2px; }
    .about-heading h1 { margin: 12px 0 18px; color: #382b27; font: 500 clamp(40px, 7vw, 64px)/1.1 'Playfair Display', serif; }
    .about-heading h1 em { color: #713d43; font-weight: 500; }
    .about-heading > p:last-child, .brand-story > div:last-child > p:not(.eyebrow), .about-contact > div > p:not(.eyebrow) { color: #75685e; font-size: 15px; line-height: 1.9; }
    .brand-story { display: grid; grid-template-columns: minmax(180px,.7fr) minmax(0,1.3fr); gap: 48px; align-items: center; padding: 42px; border: 1px solid #e9e1d7; border-radius: 20px; background: #fbf9f5; }
    .story-mark { display: grid; min-height: 220px; place-items: center; border-radius: 16px; background: #574440; color: #f6eee5; font: 500 54px 'Playfair Display', serif; letter-spacing: 5px; }
    .brand-story h2, .about-contact h2 { margin: 12px 0; color: #382b27; font: 500 clamp(26px,4vw,36px)/1.2 'Playfair Display', serif; }
    .brand-story p:last-child { margin-bottom: 0; }
    .about-contact { display: flex; justify-content: space-between; align-items: center; gap: 28px; margin-top: 28px; padding: 34px 42px; border-radius: 20px; background: #eee5d9; }
    .about-contact h2 { max-width: 470px; }
    .about-contact a { flex: 0 0 auto; padding: 13px 18px; border-radius: 24px; background: #713d43; color: #fff; font-size: 13px; font-weight: 600; text-decoration: none; }
    .about-contact a:hover { background: #522d32; }
    @media (max-width: 650px) {
      .about-page { padding: 46px 16px 60px; }
      .about-heading { margin-bottom: 32px; }
      .brand-story { grid-template-columns: 1fr; gap: 24px; padding: 22px; }
      .story-mark { min-height: 150px; }
      .about-contact { align-items: flex-start; flex-direction: column; padding: 26px 22px; }
    }
  `]
})
export class AboutComponent {}
