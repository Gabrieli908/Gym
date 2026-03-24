import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, inject } from '@angular/core';

@Component({
  selector: 'app-golds-gym-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-shell">
      <header class="site-header" [class.scrolled]="scrolled">
        <div class="container header-inner">
          <a class="brand" href="#home" aria-label="Gold's Gym Tbilisi">
            <div class="brand-mark">G</div>
            <div class="brand-text">
              <span class="brand-top">Gold's Gym</span>
              <span class="brand-bottom">Tbilisi</span>
            </div>
          </a>

          <nav class="desktop-nav">
            <a href="#contacts">Contacts</a>
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#gallery">Gallery</a>
          </nav>

          <div class="header-actions">
            <button class="lang-btn" type="button">EN</button>
            <a class="cta-btn header-cta" href="#plans">Become a Member</a>
            <button class="menu-btn" type="button" (click)="toggleMenu()" aria-label="Open menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        <div class="mobile-menu" [class.open]="mobileMenuOpen">
          <a href="#contacts" (click)="closeMenu()">Contacts</a>
          <a href="#about" (click)="closeMenu()">About</a>
          <a href="#products" (click)="closeMenu()">Products</a>
          <a href="#gallery" (click)="closeMenu()">Gallery</a>
          <a class="cta-btn mobile-cta" href="#plans" (click)="closeMenu()">Become a Member</a>
        </div>
      </header>

      <main>
        <section class="hero" id="home">
          <div class="hero-backdrop"></div>
          <div class="hero-overlay"></div>
          <div class="hero-ring hero-ring-one"></div>
          <div class="hero-ring hero-ring-two"></div>

          <div class="container hero-content reveal">
            <div class="center-logo-wrap">
              <div class="center-logo">
                <div class="center-logo-inner">G</div>
              </div>
            </div>

            <p class="hero-kicker">Gold's Gym Tbilisi</p>
            <h1>Discover the<br />Legacy</h1>
            <p class="hero-text">
              Premium training spaces, strong visual identity, modern equipment, and a bold membership experience inspired by the original Gold's Gym aesthetic.
            </p>

            <div class="hero-actions">
              <a class="cta-btn" href="#plans">Become a Member</a>
              <a class="ghost-btn" href="#about">Explore More</a>
            </div>

            <div class="hero-stats">
              <div class="stat-card">
                <strong>20K+</strong>
                <span>Members</span>
              </div>
              <div class="stat-card">
                <strong>50+</strong>
                <span>Elite Trainers</span>
              </div>
              <div class="stat-card">
                <strong>24/7</strong>
                <span>Energy</span>
              </div>
            </div>
          </div>
        </section>

        <section class="feature-strip section-small" id="products">
          <div class="container feature-grid">
            <article class="feature-card reveal">
              <div class="feature-icon">🏋</div>
              <h3>World Class Facilities</h3>
              <p>Top-tier machines, free weights, premium interiors, and a sharp luxury industrial atmosphere.</p>
            </article>
            <article class="feature-card reveal">
              <div class="feature-icon">💪</div>
              <h3>Personal Training</h3>
              <p>Structured coaching programs built for strength, body composition, endurance, and consistency.</p>
            </article>
            <article class="feature-card reveal">
              <div class="feature-icon">👥</div>
              <h3>Fitness Classes</h3>
              <p>High-energy sessions, community-driven motivation, and polished group training experiences.</p>
            </article>
          </div>
        </section>

        <section class="about section" id="about">
          <div class="container about-grid">
            <div class="about-copy reveal">
              <p class="section-kicker">The Atmosphere</p>
              <h2>Luxury industrial design with a serious training identity</h2>
              <p>
                This Angular landing page is structured to feel close to the visual tone of the reference: dark base palette, strong yellow accents, large cinematic hero, premium spacing, and layered content blocks.
              </p>
              <p>
                It uses modern frontend styling only, with clean hover states, reveal-on-scroll animations, subtle depth, section transitions, and a responsive navigation system.
              </p>
              <div class="about-points">
                <span>Bold hero section</span>
                <span>Sticky premium header</span>
                <span>Smooth entrance animations</span>
                <span>Responsive layout</span>
              </div>
            </div>

            <div class="about-visual reveal">
              <div class="about-card tall-card">
                <div class="image image-one"></div>
              </div>
              <div class="about-side">
                <div class="about-card small-card">
                  <div class="image image-two"></div>
                </div>
                <div class="about-card text-card">
                  <span>Signature Style</span>
                  <strong>Black, white, gold</strong>
                  <p>Designed to feel premium, sharp, and performance-focused.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="plans section" id="plans">
          <div class="container section-head center reveal">
            <p class="section-kicker">Membership Plans</p>
            <h2>Choose your level</h2>
            <p>Three strong pricing cards with a featured premium option, just like a polished gym conversion section should have.</p>
          </div>

          <div class="container plans-grid">
            <article class="plan-card reveal">
              <span class="plan-name">Basic</span>
              <div class="price-row"><strong>95</strong><span>₾ / month</span></div>
              <ul>
                <li>Gym access</li>
                <li>Locker room</li>
                <li>Open workout zone</li>
              </ul>
              <a href="#contacts" class="cta-btn plan-btn">Get Started</a>
            </article>

            <article class="plan-card reveal">
              <span class="plan-name">Plus</span>
              <div class="price-row"><strong>150</strong><span>₾ / month</span></div>
              <ul>
                <li>Gym + classes</li>
                <li>Priority support</li>
                <li>Trainer onboarding</li>
              </ul>
              <a href="#contacts" class="cta-btn plan-btn">Get Started</a>
            </article>

            <article class="plan-card featured reveal">
              <span class="badge">Most Popular</span>
              <span class="plan-name">Premium</span>
              <div class="price-row"><strong>230</strong><span>₾ / month</span></div>
              <ul>
                <li>All-access membership</li>
                <li>Personal training intro</li>
                <li>Premium recovery zone</li>
              </ul>
              <a href="#contacts" class="cta-btn plan-btn">Get Started</a>
            </article>
          </div>
        </section>

        <section class="gallery section" id="gallery">
          <div class="container section-head reveal">
            <p class="section-kicker">Gallery</p>
            <h2>See the energy</h2>
            <p>Layered image cards keep the site from feeling flat and make the landing page look like a real premium gym brand.</p>
          </div>

          <div class="container gallery-grid">
            <div class="gallery-item large reveal image-three"></div>
            <div class="gallery-item reveal image-four"></div>
            <div class="gallery-item reveal image-five"></div>
            <div class="gallery-item wide reveal image-six"></div>
          </div>
        </section>

        <section class="contact-cta section" id="contacts">
          <div class="container cta-panel reveal">
            <div>
              <p class="section-kicker">Ready to Train?</p>
              <h2>Build your strongest version inside a premium environment</h2>
              <p>Use this section for contact, map, form, WhatsApp, or membership inquiry in your real project.</p>
            </div>
            <div class="cta-panel-actions">
              <a class="cta-btn" href="#plans">Become a Member</a>
              <a class="ghost-btn" href="mailto:info@goldsgymtbilisi.com">Contact Us</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      color: #f5f5f5;
      --bg: #050505;
      --bg-soft: #0c0c0c;
      --card: rgba(255,255,255,0.04);
      --card-2: rgba(255,255,255,0.06);
      --line: rgba(255,255,255,0.1);
      --text-soft: #b7b7b7;
      --accent: #f0d10c;
      --accent-strong: #ffde1f;
      --shadow: 0 24px 90px rgba(0, 0, 0, 0.45);
      font-family: Arial, Helvetica, sans-serif;
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    .page-shell {
      min-height: 100vh;
      background:
        radial-gradient(circle at top, rgba(255, 208, 0, 0.08), transparent 20%),
        linear-gradient(180deg, #040404 0%, #080808 40%, #050505 100%);
      overflow: clip;
    }

    .container {
      width: min(1240px, calc(100% - 48px));
      margin: 0 auto;
    }

    .section {
      padding: 110px 0;
    }

    .section-small {
      padding: 36px 0 70px;
    }

    .section-kicker {
      margin: 0 0 14px;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 4px;
      font-size: 0.9rem;
      font-weight: 700;
    }

    .section-head {
      margin-bottom: 44px;
    }

    .section-head.center {
      text-align: center;
    }

    h1, h2, h3, p {
      margin-top: 0;
    }

    h1,
    h2,
    .plan-name,
    .brand-text,
    .desktop-nav a,
    .lang-btn,
    .cta-btn,
    .ghost-btn {
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    h1 {
      font-size: clamp(3.7rem, 7vw, 6.9rem);
      line-height: 0.93;
      font-weight: 900;
      margin-bottom: 20px;
      text-shadow: 0 6px 24px rgba(0,0,0,0.38);
    }

    h2 {
      font-size: clamp(2.2rem, 4.8vw, 4rem);
      line-height: 1.02;
      margin-bottom: 18px;
      font-weight: 900;
    }

    p {
      color: var(--text-soft);
      line-height: 1.75;
      font-size: 1rem;
    }

    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid transparent;
      transition: 240ms ease;
    }

    .site-header.scrolled {
      background: rgba(0, 0, 0, 0.9);
      border-color: rgba(255,255,255,0.08);
      box-shadow: 0 10px 40px rgba(0,0,0,0.35);
    }

    .header-inner {
      min-height: 92px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: max-content;
    }

    .brand-mark {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      border: 3px solid var(--accent);
      color: var(--accent);
      font-size: 1.35rem;
      font-weight: 900;
      box-shadow: inset 0 0 0 4px rgba(240, 209, 12, 0.08);
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
      font-weight: 800;
    }

    .brand-top {
      font-size: 0.86rem;
      color: #fff;
    }

    .brand-bottom {
      font-size: 0.76rem;
      color: var(--accent);
      margin-top: 4px;
    }

    .desktop-nav {
      display: flex;
      align-items: center;
      gap: 34px;
    }

    .desktop-nav a {
      position: relative;
      color: #fff;
      font-size: 0.95rem;
      font-weight: 700;
      opacity: 0.94;
    }

    .desktop-nav a::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -8px;
      width: 0;
      height: 2px;
      background: var(--accent);
      transition: width 220ms ease;
    }

    .desktop-nav a:hover::after {
      width: 100%;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .lang-btn,
    .menu-btn {
      background: transparent;
      border: 0;
      color: #fff;
      cursor: pointer;
    }

    .lang-btn {
      font-weight: 700;
      font-size: 0.96rem;
    }

    .cta-btn,
    .ghost-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 56px;
      padding: 0 30px;
      border-radius: 0;
      font-weight: 900;
      font-size: 0.95rem;
      transition: transform 220ms ease, background 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
    }

    .cta-btn {
      background: var(--accent);
      color: #111;
      box-shadow: 0 16px 30px rgba(240, 209, 12, 0.18);
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      background: var(--accent-strong);
      box-shadow: 0 20px 36px rgba(240, 209, 12, 0.22);
    }

    .ghost-btn {
      border: 1px solid rgba(255,255,255,0.18);
      color: #fff;
      background: rgba(255,255,255,0.02);
    }

    .ghost-btn:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      color: var(--accent);
    }

    .menu-btn {
      display: none;
      width: 42px;
      height: 42px;
      position: relative;
      padding: 0;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
    }

    .menu-btn span {
      display: block;
      width: 22px;
      height: 2px;
      margin: 0 auto;
      background: white;
    }

    .mobile-menu {
      display: none;
    }

    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding-top: 120px;
      isolation: isolate;
    }

    .hero-backdrop,
    .hero-overlay,
    .hero-ring {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .hero-backdrop {
      background:
        linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.72)),
        linear-gradient(to right, rgba(0,0,0,0.42), rgba(0,0,0,0.14)),
        url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1800&q=80') center center / cover no-repeat;
      transform: scale(1.03);
    }

    .hero-overlay {
      background:
        radial-gradient(circle at 50% 16%, rgba(255,255,255,0.12), transparent 24%),
        linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.72) 100%);
      z-index: 0;
    }

    .hero-ring {
      inset: auto;
      border-radius: 50%;
      border: 6px solid rgba(255,255,255,0.18);
      filter: blur(0.2px);
      animation: floatRing 8s ease-in-out infinite;
      z-index: 0;
    }

    .hero-ring-one {
      width: 420px;
      height: 420px;
      top: 74px;
      left: 18%;
      border-color: rgba(255,255,255,0.16);
    }

    .hero-ring-two {
      width: 540px;
      height: 540px;
      top: 120px;
      right: 8%;
      border-color: rgba(255,255,255,0.1);
      animation-duration: 10s;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-bottom: 70px;
    }

    .center-logo-wrap {
      margin-bottom: 24px;
    }

    .center-logo {
      width: clamp(180px, 24vw, 310px);
      aspect-ratio: 1;
      border: 12px solid var(--accent);
      border-radius: 50%;
      display: grid;
      place-items: center;
      box-shadow:
        0 0 0 8px rgba(240, 209, 12, 0.08),
        0 18px 40px rgba(0,0,0,0.28);
      animation: pulseLogo 4s ease-in-out infinite;
    }

    .center-logo-inner {
      width: 42%;
      aspect-ratio: 1;
      border-radius: 50%;
      border: 9px solid var(--accent);
      display: grid;
      place-items: center;
      color: var(--accent);
      font-weight: 900;
      font-size: clamp(2.8rem, 5vw, 4rem);
    }

    .hero-kicker {
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 6px;
      font-weight: 800;
      font-size: 1.05rem;
      margin-bottom: 18px;
    }

    .hero-text {
      max-width: 760px;
      font-size: 1.05rem;
      margin-bottom: 30px;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: 42px;
    }

    .hero-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(180px, 1fr));
      gap: 18px;
      width: min(780px, 100%);
    }

    .stat-card {
      background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.025));
      border: 1px solid rgba(255,255,255,0.08);
      padding: 22px;
      backdrop-filter: blur(6px);
      box-shadow: var(--shadow);
    }

    .stat-card strong {
      display: block;
      font-size: 2rem;
      font-weight: 900;
      color: white;
      margin-bottom: 4px;
    }

    .stat-card span {
      color: var(--text-soft);
      text-transform: uppercase;
      letter-spacing: 1.5px;
      font-size: 0.8rem;
    }

    .feature-strip {
      position: relative;
      margin-top: -36px;
      z-index: 2;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0;
      border: 1px solid rgba(255,255,255,0.06);
      background: linear-gradient(180deg, rgba(5,5,5,0.9), rgba(10,10,10,0.95));
      box-shadow: var(--shadow);
    }

    .feature-card {
      padding: 42px 32px;
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.06);
      transition: transform 240ms ease, background 240ms ease;
    }

    .feature-card:last-child {
      border-right: 0;
    }

    .feature-card:hover {
      transform: translateY(-6px);
      background: rgba(255,255,255,0.02);
    }

    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: 14px;
    }

    .feature-card h3 {
      font-size: 1.4rem;
      margin-bottom: 12px;
      font-weight: 900;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 42px;
      align-items: center;
    }

    .about-copy p {
      max-width: 650px;
    }

    .about-points {
      margin-top: 28px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .about-points span {
      padding: 12px 16px;
      border: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.03);
      color: #fff;
      font-size: 0.92rem;
    }

    .about-visual {
      display: grid;
      grid-template-columns: 1.05fr 0.78fr;
      gap: 18px;
      min-height: 620px;
    }

    .about-side {
      display: grid;
      grid-template-rows: 1fr auto;
      gap: 18px;
    }

    .about-card {
      position: relative;
      overflow: hidden;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      box-shadow: var(--shadow);
      min-height: 180px;
    }

    .tall-card {
      min-height: 100%;
    }

    .small-card {
      min-height: 260px;
    }

    .text-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 10px;
      background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.025));
    }

    .text-card span {
      color: var(--accent);
      font-size: 0.85rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      font-weight: 800;
    }

    .text-card strong {
      font-size: 1.55rem;
      font-weight: 900;
    }

    .image {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
      transition: transform 500ms ease;
    }

    .about-card:hover .image,
    .gallery-item:hover {
      transform: scale(1.05);
    }

    .image-one {
      background-image: linear-gradient(rgba(0,0,0,0.12), rgba(0,0,0,0.22)), url('https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80');
    }

    .image-two {
      background-image: linear-gradient(rgba(0,0,0,0.14), rgba(0,0,0,0.26)), url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80');
    }

    .plans {
      background: linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0));
    }

    .plans-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .plan-card {
      position: relative;
      padding: 32px;
      background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: var(--shadow);
      transition: transform 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
    }

    .plan-card:hover {
      transform: translateY(-10px);
      border-color: rgba(240, 209, 12, 0.45);
      box-shadow: 0 32px 90px rgba(0,0,0,0.5);
    }

    .plan-card.featured {
      background: linear-gradient(180deg, rgba(240, 209, 12, 0.12), rgba(255,255,255,0.035));
      border-color: rgba(240, 209, 12, 0.3);
    }

    .badge {
      position: absolute;
      top: 18px;
      right: 18px;
      padding: 8px 12px;
      background: var(--accent);
      color: #111;
      font-weight: 900;
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .plan-name {
      display: block;
      font-size: 1.7rem;
      font-weight: 900;
      margin-bottom: 18px;
    }

    .price-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      margin-bottom: 24px;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }

    .price-row strong {
      font-size: 4rem;
      line-height: 0.95;
      font-weight: 900;
    }

    .price-row span {
      color: var(--text-soft);
      font-size: 1rem;
      margin-bottom: 6px;
    }

    .plan-card ul {
      list-style: none;
      padding: 0;
      margin: 0 0 28px;
    }

    .plan-card li {
      position: relative;
      padding-left: 22px;
      margin-bottom: 14px;
      color: #d8d8d8;
    }

    .plan-card li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 10px;
      width: 9px;
      height: 9px;
      border: 2px solid var(--accent);
      border-radius: 50%;
    }

    .plan-btn {
      width: 100%;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr 0.8fr;
      grid-template-rows: 280px 280px;
      gap: 18px;
    }

    .gallery-item {
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,0.06);
      box-shadow: var(--shadow);
      background-size: cover;
      background-position: center;
      transition: transform 450ms ease, filter 260ms ease;
      will-change: transform;
    }

    .gallery-item::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.28));
    }

    .gallery-item.large {
      grid-row: span 2;
    }

    .gallery-item.wide {
      grid-column: span 2;
    }

    .image-three {
      background-image: url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80');
    }

    .image-four {
      background-image: url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80');
    }

    .image-five {
      background-image: url('https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80');
    }

    .image-six {
      background-image: url('https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80');
    }

    .contact-cta {
      padding-top: 70px;
      padding-bottom: 120px;
    }

    .cta-panel {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 28px;
      padding: 42px;
      background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(240,209,12,0.08));
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: var(--shadow);
    }

    .cta-panel h2 {
      max-width: 760px;
      margin-bottom: 12px;
    }

    .cta-panel-actions {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .reveal {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 700ms ease, transform 700ms ease;
    }

    .reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    @keyframes pulseLogo {
      0%, 100% {
        transform: translateY(0);
        box-shadow: 0 0 0 8px rgba(240, 209, 12, 0.08), 0 18px 40px rgba(0,0,0,0.28);
      }
      50% {
        transform: translateY(-6px);
        box-shadow: 0 0 0 12px rgba(240, 209, 12, 0.06), 0 24px 50px rgba(0,0,0,0.32);
      }
    }

    @keyframes floatRing {
      0%, 100% {
        transform: translateY(0) scale(1);
      }
      50% {
        transform: translateY(-12px) scale(1.02);
      }
    }

    @media (max-width: 1100px) {
      .desktop-nav,
      .header-cta,
      .lang-btn {
        display: none;
      }

      .menu-btn {
        display: inline-flex;
      }

      .mobile-menu {
        display: grid;
        gap: 14px;
        padding: 0 24px;
        max-height: 0;
        overflow: hidden;
        background: rgba(6, 6, 6, 0.98);
        border-bottom: 1px solid rgba(255,255,255,0.06);
        transition: max-height 260ms ease, padding 260ms ease;
      }

      .mobile-menu.open {
        max-height: 340px;
        padding: 20px 24px 24px;
      }

      .mobile-menu a {
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .mobile-cta {
        width: 100%;
        margin-top: 4px;
      }

      .about-grid,
      .plans-grid,
      .gallery-grid,
      .feature-grid,
      .cta-panel {
        grid-template-columns: 1fr;
      }

      .feature-card {
        border-right: 0;
        border-bottom: 1px solid rgba(255,255,255,0.06);
      }

      .feature-card:last-child {
        border-bottom: 0;
      }

      .about-visual {
        min-height: auto;
        grid-template-columns: 1fr;
      }

      .about-side {
        grid-template-rows: auto;
      }

      .gallery-grid {
        grid-template-rows: 280px 240px 240px 280px;
      }

      .gallery-item.large,
      .gallery-item.wide {
        grid-row: auto;
        grid-column: auto;
      }

      .cta-panel {
        align-items: flex-start;
      }
    }

    @media (max-width: 800px) {
      .container {
        width: min(100% - 28px, 1240px);
      }

      .hero {
        min-height: auto;
        padding-top: 140px;
        padding-bottom: 80px;
      }

      .hero-ring {
        display: none;
      }

      .hero-stats {
        grid-template-columns: 1fr;
      }

      .hero-actions,
      .cta-panel-actions {
        flex-direction: column;
        width: 100%;
      }

      .hero-actions a,
      .cta-panel-actions a {
        width: 100%;
      }

      h1 {
        font-size: clamp(2.8rem, 13vw, 4.3rem);
      }

      h2 {
        font-size: clamp(1.8rem, 9vw, 2.8rem);
      }

      .center-logo {
        width: 190px;
        border-width: 9px;
      }

      .center-logo-inner {
        border-width: 7px;
      }

      .price-row strong {
        font-size: 3.1rem;
      }

      .cta-panel {
        padding: 28px;
      }
    }
  `]
})
export class GoldsGymLandingComponent implements AfterViewInit {
  private readonly host = inject(ElementRef<HTMLElement>);
  scrolled = false;
  mobileMenuOpen = false;

  ngAfterViewInit(): void {
    const items = this.host.nativeElement.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    items.forEach((item: Element) => observer.observe(item));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 18;
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }
}
