:root{--rose:#b98583;--rose-dark:#986b69;--rose-deep:#805957;--cream:#fbf7f1;--paper:#fffdfb;--ink:#302b2a;--muted:#766d69;--line:#e8ddd7;--serif:"Playfair Display",Georgia,serif;--sans:"DM Sans",Arial,sans-serif;--content:1160px}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0;color:var(--ink);background:var(--paper);font-family:var(--sans);-webkit-font-smoothing:antialiased}img{max-width:100%;display:block}a{color:inherit;text-decoration:none}button{font:inherit}.site-header{height:86px;padding:0 6.5%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(185,133,131,.2);background:rgba(255,253,251,.97);position:sticky;top:0;z-index:20;backdrop-filter:blur(12px)}.brand{display:flex;align-items:center;gap:12px}.brand-mark{width:43px;height:43px;object-fit:contain}.brand-name{font-size:12px;letter-spacing:.19em;font-weight:700;line-height:1.6}.brand-name span{display:block;font-size:8px;letter-spacing:.24em;color:var(--rose-dark)}.main-nav{display:flex;align-items:center;gap:clamp(13px,1.8vw,27px);font-size:11px;color:#514946}.main-nav a:not(.nav-book):hover,.text-link:hover{color:var(--rose-dark)}.nav-book{border:1px solid var(--rose);padding:12px 17px;color:var(--rose-dark);transition:.2s}.nav-book:hover{background:var(--rose);color:white}.menu-toggle{display:none;border:0;background:transparent;font-size:25px;color:var(--ink);cursor:pointer}.hero{min-height:450px;;padding:72px 8% 78px;display:grid;grid-template-columns:.92fr 1.08fr;align-items:center;gap:6%;position:relative;overflow:hidden;background:var(--cream)}.hero-copy{min-height:450px;position:relative;z-index:1}.eyebrow{margin:0 0 19px;color:var(--rose-dark);font-size:9px;font-weight:700;letter-spacing:.23em;text-transform:uppercase}.hero h1,h2,.step-card h2{font-family:var(--serif);font-weight:500}.hero h1{font-size:clamp(49px,5.5vw,76px);line-height:1.08;letter-spacing:-.035em;margin:0 0 22px}.hero h1 em,.tailored-section h2 em{color:var(--rose);font-weight:500}.hero-intro{max-width:420px;color:var(--muted);font-size:14px;line-height:1.9}.hero-actions{display:flex;align-items:center;flex-wrap:wrap;gap:25px;margin-top:31px}.button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 23px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;transition:.2s}.button-dark{background:var(--rose-dark);color:white}.button-dark:hover{background:var(--ink)}.text-link{display:inline-block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid var(--rose);padding-bottom:7px}.hero-note{margin-top:42px;font-size:9px;letter-spacing:.1em;color:#8b807b}.hero-image-wrap{height:min(490px,48vw);min-height:250px;position:relative;z-index:1}.hero-image{width:100%;height:100%;object-fit:cover;object-position:center}.hero-image-caption{position:absolute;bottom:0;right:0;background:var(--paper);padding:15px 18px;font-size:8px;letter-spacing:.15em}.hero-image-caption span{color:var(--rose);margin-right:12px}.hero-watermark{position:absolute;right:39%;bottom:-195px;font:570px/1 var(--serif);color:rgba(185,133,131,.055);pointer-events:none}.steps-section{padding:0 8%;background:var(--paper)}.steps-grid{max-width:var(--content);margin:auto;display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);transform:translateY(-1px)}.step-card{text-align:center;padding:34px 24px 31px;border-right:1px solid var(--line)}.step-card:last-child{border-right:0}.step-number{font-size:8px;letter-spacing:.22em;color:var(--rose-dark)}.step-card h2{font-size:25px;margin:13px 0 8px}.step-card p{font-size:11px;color:var(--muted);margin:0 0 18px}.step-card a{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--rose-dark)}.step-card a span{margin-left:7px}.success-story{display:grid;grid-template-columns:1fr 1fr;min-height:310px;background:var(--rose);color:white}.success-image{min-height:310px}.success-image img{width:100%;height:100%;object-fit:cover}.success-copy{padding:55px 12%;display:flex;flex-direction:column;justify-content:center}.success-copy .eyebrow{color:#f4e5e1}.success-copy blockquote{font:clamp(21px,2.4vw,31px)/1.45 var(--serif);margin:0;max-width:570px}.success-credit{font-size:8px;letter-spacing:.2em;margin:24px 0 0;color:#f4e5e1}.story-preview{max-width:var(--content);margin:0 auto;padding:90px 7%;display:grid;grid-template-columns:1fr 1fr;gap:9%;align-items:center}.story-preview-image{height:340px}.story-preview-image img{width:100%;height:100%;object-fit:cover}.story-preview-copy h2,.section-heading h2,.our-story-copy h2,.accreditation-copy h2{font-size:clamp(35px,4vw,49px);line-height:1.15;margin:0 0 17px}.story-preview-copy>p:not(.eyebrow){font-size:13px;line-height:1.9;color:var(--muted);max-width:440px;margin:0 0 25px}.quick-links{background:var(--cream);padding:25px 8%;display:flex;justify-content:center;flex-wrap:wrap;gap:18px 42px}.quick-links a{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--rose-dark)}.quick-links a:hover{text-decoration:underline}.tailored-section{padding:74px 12%;background:var(--rose-dark);color:white;display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:center}.tailored-section .eyebrow{color:#f0deda}.tailored-section h2{font-size:clamp(44px,5vw,65px);line-height:1.02;margin:0}.tailored-section h2 em{color:#e7c9c5}.tailored-section>div+div p{font-size:13px;line-height:1.9;color:#f5e9e6;margin:0 0 24px;max-width:480px}.button-outline{border:1px solid rgba(255,255,255,.75);color:white}.button-outline:hover{background:white;color:var(--rose-dark)}.treatments-section{max-width:var(--content);margin:auto;padding:100px 7% 90px}.section-heading{text-align:center;margin:0 auto 52px;max-width:620px}.section-heading>p:last-child{font-size:12px;color:var(--muted);line-height:1.8}.section-heading h2{margin-bottom:12px}.price-group{margin:0 0 55px}.price-group-heading{display:flex;align-items:baseline;gap:15px;border-bottom:1px solid var(--rose);padding-bottom:13px;margin-bottom:0}.price-group-heading>span{font-size:9px;letter-spacing:.15em;color:var(--rose-dark)}.price-group-heading h3{font:30px var(--serif);font-weight:500;margin:0}.price-table-wrap{overflow-x:auto}.price-table{width:100%;border-collapse:collapse;text-align:left}.price-table th{background:var(--rose);color:white;font-size:8px;letter-spacing:.17em;text-transform:uppercase;font-weight:600;padding:13px 17px}.price-table td{padding:17px;border-bottom:1px solid var(--line);font-size:11px;line-height:1.8;vertical-align:middle}.price-table th:nth-child(2),.price-table th:nth-child(3),.price-table td:nth-child(2),.price-table td:nth-child(3){width:18%;white-space:nowrap}.price-table td:nth-child(2),.price-table td:nth-child(3){color:var(--muted)}.price-table td:nth-child(3){font-weight:600;color:var(--rose-dark)}.price-table td strong{display:block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}.price-table td small{display:block;max-width:480px;font-size:10px;line-height:1.65;color:var(--muted);margin-top:4px}.table-book{display:inline-flex;gap:12px;align-items:center;margin-top:15px;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--rose-dark);border-bottom:1px solid var(--rose);padding-bottom:7px}.contact-band{padding:62px 10%;background:var(--rose-dark);color:white;display:flex;justify-content:space-between;align-items:center;gap:35px}.contact-band .eyebrow{color:#f0deda}.contact-band h2{font:clamp(32px,4vw,46px)/1.15 var(--serif);max-width:570px;margin:0 0 12px}.contact-band p:not(.eyebrow){font-size:12px;line-height:1.8;color:#f5e9e6;max-width:570px;margin:0}.button-light{background:var(--paper);color:var(--rose-dark);white-space:nowrap}.button-light:hover{background:var(--ink);color:white}.faq-section{padding:90px 8%;background:var(--cream)}.faq-section .section-heading{margin-bottom:35px}.faq-list{max-width:850px;margin:auto;border-top:1px solid var(--line)}.faq-list details{border-bottom:1px solid var(--line);padding:21px 4px}.faq-list summary{cursor:pointer;list-style:none;font:20px var(--serif);position:relative;padding-right:35px}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary:after{content:"+";position:absolute;right:5px;top:0;color:var(--rose-dark);font:22px var(--sans)}.faq-list details[open] summary:after{content:"−"}.faq-list details p{font-size:12px;line-height:1.8;color:var(--muted);max-width:700px;margin:14px 0 0}.our-story-section{max-width:var(--content);margin:auto;padding:100px 7%;display:grid;grid-template-columns:.9fr 1.1fr;gap:9%;align-items:center}.our-story-image{height:510px}.our-story-image img{width:100%;height:100%;object-fit:cover;object-position:center}.our-story-copy h2{margin-bottom:24px}.our-story-copy>p:not(.eyebrow){font-size:12px;line-height:1.9;color:var(--muted);margin:0 0 15px}.accreditation-section{display:grid;grid-template-columns:1fr 1fr;background:var(--rose);color:white}.accreditation-image{min-height:380px}.accreditation-image img{width:100%;height:100%;object-fit:cover}.accreditation-copy{padding:65px 12%;display:flex;flex-direction:column;justify-content:center}.accreditation-copy .eyebrow{color:#f4e5e1}.accreditation-copy h2{margin:0 0 12px}.accreditation-copy h3{font:28px var(--serif);margin:0 0 4px}.accreditation-subtitle{font-size:9px;letter-spacing:.08em;color:#f4e5e1;margin:0 0 18px}.accreditation-copy>p:not(.eyebrow):not(.accreditation-subtitle){font-size:11px;line-height:1.9;color:#fff5f2;max-width:470px}.accreditation-copy .text-link{align-self:flex-start;border-color:#f4e5e1;margin-top:12px}.quote-section{text-align:center;padding:75px 7%;background:var(--cream)}.quote-mark{font:65px/ .7 var(--serif);color:var(--rose);margin:0 0 17px}.quote-section blockquote{font:clamp(34px,5vw,55px)/1.12 var(--serif);text-transform:uppercase;margin:0 0 17px;color:var(--rose-dark)}.quote-section p:not(.quote-mark){font-size:11px;color:var(--muted);margin:0 0 10px}.quote-section span{font-size:8px;letter-spacing:.2em;color:var(--rose-dark)}.testimonials-section{padding:90px 8% 100px}.testimonials-section .section-heading{margin-bottom:38px}.testimonial-grid{max-width:var(--content);margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.testimonial-card{background:var(--cream);padding:30px 27px;min-height:205px;display:flex;flex-direction:column}.stars{font-size:13px;letter-spacing:.16em;color:var(--rose-dark)}.testimonial-card blockquote{font:19px/1.5 var(--serif);margin:17px 0 22px;flex:1}.testimonial-card>p{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--rose-dark);margin:0}.reviews-link{display:table;margin:32px auto 0}
@media(max-width:950px){.site-header{padding:0 5%}.main-nav{gap:12px;font-size:10px}.hero{padding-left:6%;padding-right:6%}.our-story-section{gap:6%}}
@media(max-width:780px){html{scroll-padding-top:75px}.site-header{height:74px;padding:0 5%}.menu-toggle{display:block}.main-nav{display:none;position:absolute;top:74px;left:0;right:0;padding:15px 6% 24px;background:var(--paper);border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;gap:0;box-shadow:0 12px 18px rgba(48,43,42,.06)}.main-nav.open{display:flex}.main-nav a{padding:13px 0;font-size:12px}.main-nav .nav-book{text-align:center;margin-top:9px;padding:14px}.hero{grid-template-columns:1fr;padding:55px 7% 50px;gap:32px}.hero-copy{max-width:650px}.hero-image-wrap{height:430px;min-height:0}.hero-watermark{right:2%;bottom:260px;font-size:360px}.steps-section{padding:0 6%}.step-card{padding:28px 15px}.step-card h2{font-size:22px}.success-story{grid-template-columns:1fr}.success-image{height:260px;min-height:0}.success-copy{padding:43px 9%}.story-preview{padding:70px 7%;gap:6%}.story-preview-image{height:300px}.tailored-section{padding:60px 9%;gap:7%}.treatments-section{padding:75px 5%}.contact-band{align-items:flex-start;flex-direction:column;padding:52px 8%}.our-story-section{padding:75px 7%;gap:6%}.our-story-image{height:430px}.accreditation-copy{padding:45px 9%}.site-footer{padding-left:7%;padding-right:7%}}
@media(max-width:560px){.brand-mark{width:37px;height:37px}.brand-name{font-size:10px}.brand-name span{font-size:7px}.hero{padding-top:45px}.hero h1{font-size:48px}.hero-intro{font-size:13px}.hero-image-wrap{height:340px}.hero-actions{align-items:flex-start;flex-direction:column;gap:18px}.hero-note{margin-top:29px}.steps-grid{grid-template-columns:1fr}.step-card{border-right:0;border-bottom:1px solid var(--line);padding:25px 20px}.step-card:last-child{border-bottom:0}.story-preview{grid-template-columns:1fr;padding:60px 7%;gap:28px}.story-preview-image{height:280px}.story-preview-copy h2{font-size:38px}.quick-links{gap:16px 22px;padding:22px 6%}.quick-links a{font-size:8px}.tailored-section{grid-template-columns:1fr;gap:24px;padding:50px 8%}.tailored-section h2{font-size:49px}.treatments-section{padding:65px 5%}.section-heading{margin-bottom:36px}.section-heading h2{font-size:37px}.price-group{margin-bottom:42px}.price-group-heading h3{font-size:25px}.price-table{min-width:520px}.price-table th,.price-table td{padding:13px 12px}.contact-band h2{font-size:36px}.faq-section{padding:65px 7%}.faq-list summary{font-size:18px}.our-story-section{grid-template-columns:1fr;padding:65px 7%;gap:30px}.our-story-image{height:360px}.our-story-copy h2{font-size:40px}.accreditation-section{grid-template-columns:1fr}.accreditation-image{height:150px;min-height:0}.accreditation-copy{padding:45px 8%}.quote-section{padding:60px 6%}.quote-section blockquote{font-size:37px}.testimonials-section{padding:65px 7%}.testimonial-grid{grid-template-columns:1fr;gap:13px}.testimonial-card{min-height:0;padding:25px}.testimonial-card blockquote{margin-bottom:18px}
}


/* =========================================
   BROWNS REHAB — REFINED MEDIA & FOOTER
   ========================================= */

/* Consistent, subtle image and video corners */
img,
video {
  border-radius: 4px;
}

/* Homepage hero video */
.hero > .hero-video-wrap {
  width: 100%;
  height: 360px;
  min-height: 0;
  max-height: 360px;
  position: relative;
  z-index: 1;
  overflow: hidden;
  border-radius: 5px;
}

.hero > .hero-video-wrap .hero-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: inherit;
  filter: brightness(0.88) saturate(0.78);
}

/* Treatments video — independently sized */
.treatments-section > .hero-video-wrap {
  width: 100%;
  height: 300px;
  min-height: 0;
  margin: 0 0 45px;
  overflow: hidden;
  border-radius: 5px;
}

.treatments-section > .hero-video-wrap .hero-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: inherit;
}

/* Slightly smaller story image on larger laptop screens */
@media (min-width: 951px) {
  .story-preview-image {
    height: 290px;
  }
}

/* Footer layout */
.site-footer {
  display: block;
  width: 100%;
  background: var(--ink);
  color: var(--paper);
  padding: 48px 8% 20px;
}

.footer-inner {
  width: 100%;
  max-width: var(--content);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto;
  align-items: start;
  gap: 32px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.footer-logo {
  display: block;
  flex: 0 0 58px;
  width: 58px;
  height: 58px;
  object-fit: contain;
  background: var(--paper);
  border-radius: 2px;
}

.footer-brand .brand-name {
  display: block;
  color: var(--paper);
  font-size: 11px;
  letter-spacing: .17em;
  line-height: 1.7;
}

.footer-brand .brand-name span {
  display: block;
  color: #d9aaa6;
  font-size: 7px;
  letter-spacing: .2em;
}

.footer-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  color: #d8ceca;
  font-size: 11px;
  line-height: 1.7;
}

.footer-details strong {
  color: var(--paper);
  font: 24px/1.2 var(--serif);
}

.footer-details address {
  font-style: normal;
}

.footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 13px;
  padding-top: 2px;
  font-size: 11px;
}

.footer-links a {
  color: var(--paper);
  transition: color .2s ease;
}

.footer-links a:hover,
.footer-links a:focus-visible,
.footer-bottom a:hover,
.footer-bottom a:focus-visible {
  color: #d9aaa6;
}

.footer-bottom {
  width: 100%;
  max-width: var(--content);
  margin: 34px auto 0;
  padding-top: 17px;
  border-top: 1px solid rgba(255, 255, 255, .18);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  color: #d8ceca;
  font-size: 10px;
  letter-spacing: .04em;
}

.footer-bottom p {
  margin: 0;
}

.footer-bottom a {
  color: var(--paper);
  transition: color .2s ease;
}

/* Tablet */
@media (max-width: 780px) {
  .hero-copy {
    min-height: 0;
  }

  .hero > .hero-video-wrap {
    height: 320px;
    max-height: 320px;
  }

  .treatments-section > .hero-video-wrap {
    height: 260px;
  }

  .site-footer {
    padding-left: 7%;
    padding-right: 7%;
  }

  .footer-inner {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 24px 30px;
  }

  .footer-brand {
    grid-column: 1;
    grid-row: 1;
  }

  .footer-details {
    grid-column: 1;
    grid-row: 2;
  }

  .footer-links {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}

/* Mobile */
@media (max-width: 560px) {
  .hero-copy {
    min-height: 0;
  }

  .hero > .hero-video-wrap {
    height: 260px;
    max-height: 260px;
  }

  .treatments-section > .hero-video-wrap {
    height: 220px;
    margin-bottom: 35px;
  }

  .site-footer {
    padding: 38px 7% 18px;
  }

  .footer-inner {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .footer-brand,
  .footer-details,
  .footer-links {
    grid-column: 1;
    grid-row: auto;
  }

  .footer-links {
    align-items: flex-start;
    gap: 14px;
    padding-top: 0;
  }

  .footer-bottom {
    margin-top: 28px;
    padding-top: 16px;
    font-size: 9px;
  }
}

/* Respect reduced-motion preferences */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
  }
}
