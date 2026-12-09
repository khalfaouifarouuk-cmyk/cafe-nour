/* ============ RESET & BASE ============ */
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { 
  font-family: 'Manrope', sans-serif; 
  background: #faf6f1; 
  color: #3d2817; 
  line-height: 1.6;
  overflow-x: hidden;
}
.container { width: 92%; max-width: 1200px; margin: 0 auto; }
em { font-family: 'DM Serif Display', serif; font-style: italic; font-weight: 400; }

/* ============ NAVBAR ============ */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(250,246,241,0.95);
  backdrop-filter: blur(10px);
  padding: 0.8rem 0;
  z-index: 100;
  border-bottom: 1px solid rgba(139,90,43,0.1);
}
.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
}
.logo { display: flex; align-items: center; gap: 0.6rem; text-decoration: none; }
.logo-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, #a67c52, #6f4e37);
  display: grid;
  place-items: center;
  font-size: 1.3rem;
  box-shadow: 0 4px 15px rgba(111,78,55,0.3);
}
.logo-text { font-size: 1.2rem; font-weight: 700; color: #3d2817; }
.logo-text span { color: #a67c52; }
.btn-wa-nav {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: #25D366;
  color: #fff;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: 0.3s;
}
.btn-wa-nav svg { width: 18px; height: 18px; }
.btn-wa-nav:hover { background: #128C7E; transform: scale(1.05); }

/* ============ HERO (SPLIT) ============ */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  padding: 7rem 0 3rem;
  overflow: hidden;
  background: #faf6f1;
}
.hero-bg {
  position: absolute;
  top: 0;
  right: 0;
  width: 60%;
  height: 100%;
  background: linear-gradient(135deg, #f5ede4, #e8dcc9);
  clip-path: polygon(20% 0, 100% 0, 100% 100%, 0 100%);
  z-index: 0;
}
.hero-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}
.hero-badge {
  display: inline-block;
  color: #8b5a2b;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-size: 0.7rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  padding: 0.4rem 1rem;
  background: rgba(166,124,82,0.1);
  border-radius: 999px;
}
.hero h1 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  line-height: 1;
  margin-bottom: 1.5rem;
  color: #3d2817;
  font-weight: 400;
}
.hero h1 em { color: #a67c52; }
.hero-subtitle {
  font-size: 1.05rem;
  color: #6f4e37;
  margin-bottom: 2rem;
  max-width: 450px;
}
.hero-cta { 
  display: flex; 
  gap: 1rem; 
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 3rem; 
}
.btn-primary {
  display: inline-block;
  background: #3d2817;
  color: #faf6f1;
  padding: 1rem 2rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  transition: 0.3s;
}
.btn-primary:hover { background: #6f4e37; transform: translateY(-2px); }
.btn-link {
  color: #3d2817;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: 0.3s;
}
.btn-link:hover { color: #a67c52; }
.hero-stats {
  display: flex;
  gap: 2rem;
  align-items: center;
}
.stat { display: flex; flex-direction: column; }
.stat-number {
  font-family: 'DM Serif Display', serif;
  font-size: 2rem;
  color: #3d2817;
}
.stat-label {
  font-size: 0.75rem;
  color: #8b5a2b;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(139,90,43,0.2);
}

/* Hero visual */
.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
}
.hero-circle {
  position: absolute;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d4a574, #a67c52);
  opacity: 0.3;
}
.hero-img {
  width: 320px;
  height: 320px;
  border-radius: 50%;
  object-fit: cover;
  position: relative;
  z-index: 2;
  box-shadow: 0 30px 60px rgba(61,40,23,0.3);
  border: 8px solid #faf6f1;
}
.hero-float-card {
  position: absolute;
  bottom: 20px;
  left: 10%;
  background: #fff;
  padding: 1rem 1.2rem;
  border-radius: 16px;
  box-shadow: 0 15px 40px rgba(61,40,23,0.15);
  display: flex;
  align-items: center;
  gap: 0.8rem;
  z-index: 3;
}
.float-icon { font-size: 1.8rem; }
.hero-float-card strong { display: block; color: #3d2817; font-size: 0.9rem; }
.hero-float-card span { color: #8b5a2b; font-size: 0.8rem; }

/* ============ FEATURES BAR ============ */
.features-bar {
  background: #3d2817;
  padding: 2rem 0;
  color: #faf6f1;
}
.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
.feature-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.feature-icon { font-size: 2rem; }
.feature-item strong { display: block; font-size: 1rem; }
.feature-item span { color: #d4a574; font-size: 0.85rem; }

/* ============ MENU ============ */
.menu { padding: 5rem 0; background: #faf6f1; }
.section-header { text-align: center; margin-bottom: 3rem; }
.section-badge {
  color: #a67c52;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-size: 0.7rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}
.section-header h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 0.8rem;
  color: #3d2817;
  font-weight: 400;
}
.section-header p { color: #6f4e37; font-size: 1rem; }

/* Tabs */
.menu-tabs {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}
.tab {
  padding: 0.7rem 1.5rem;
  border-radius: 999px;
  border: 1.5px solid rgba(139,90,43,0.3);
  background: transparent;
  color: #6f4e37;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: 0.3s;
  font-family: inherit;
}
.tab.active {
  background: #3d2817;
  color: #faf6f1;
  border-color: #3d2817;
}

/* Menu list */
.menu-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 700px;
  margin: 0 auto;
}
.menu-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 1.2rem;
  align-items: center;
  background: #fff;
  padding: 1rem;
  border-radius: 16px;
  transition: 0.3s;
  border: 1px solid rgba(139,90,43,0.1);
}
.menu-item:hover {
  transform: translateX(5px);
  border-color: #a67c52;
  box-shadow: 0 10px 30px rgba(111,78,55,0.1);
}
.menu-item-img {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  object-fit: cover;
}
.menu-item-info h3 {
  font-family: 'DM Serif Display', serif;
  font-size: 1.2rem;
  color: #3d2817;
  margin-bottom: 0.3rem;
  font-weight: 400;
}
.menu-item-info p {
  color: #8b5a2b;
  font-size: 0.85rem;
}
.menu-item-price {
  font-family: 'DM Serif Display', serif;
  font-size: 1.3rem;
  color: #a67c52;
  white-space: nowrap;
}

/* ============ GALLERY ============ */
.gallery { padding: 5rem 0; background: #f5ede4; }
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
.gallery-grid img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 16px;
  transition: 0.3s;
}
.gallery-grid img:hover { transform: scale(1.03); }

/* ============ STEPS (TIMELINE) ============ */
.steps { padding: 5rem 0; background: #faf6f1; }
.timeline {
  max-width: 500px;
  margin: 0 auto;
  position: relative;
}
.timeline-item {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
  position: relative;
  z-index: 2;
}
.timeline-dot {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #3d2817;
  color: #faf6f1;
  display: grid;
  place-items: center;
  font-family: 'DM Serif Display', serif;
  font-size: 1.3rem;
  flex-shrink: 0;
}
.timeline-content h3 {
  font-family: 'DM Serif Display', serif;
  font-size: 1.3rem;
  color: #3d2817;
  margin-bottom: 0.3rem;
  font-weight: 400;
}
.timeline-content p { color: #6f4e37; font-size: 0.95rem; }
.timeline-line {
  width: 2px;
  height: 40px;
  background: rgba(139,90,43,0.2);
  margin-left: 24px;
}

/* ============ TESTIMONIALS ============ */
.testimonials { padding: 5rem 0; background: #f5ede4; }
.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
.testimonial {
  background: #fff;
  padding: 2rem;
  border-radius: 20px;
  border: 1px solid rgba(139,90,43,0.1);
}
.testimonial-stars {
  color: #a67c52;
  letter-spacing: 2px;
  margin-bottom: 1rem;
}
.testimonial p {
  font-style: italic;
  color: #3d2817;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  line-height: 1.7;
}
.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.author-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg, #a67c52, #6f4e37);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 1.1rem;
}
.testimonial-author strong { display: block; color: #3d2817; font-size: 0.95rem; }
.testimonial-author span { color: #8b5a2b; font-size: 0.8rem; }

/* ============ CTA ============ */
.cta-section {
  padding: 5rem 0;
  background: #3d2817;
  color: #faf6f1;
  text-align: center;
}
.cta-inner h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  font-weight: 400;
}
.cta-inner h2 em { color: #d4a574; }
.cta-inner p { color: rgba(250,246,241,0.8); margin-bottom: 2rem; font-size: 1.05rem; }
.btn-wa-large {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: #25D366;
  color: #fff;
  padding: 1rem 2rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  transition: 0.3s;
  box-shadow: 0 10px 30px rgba(37,211,102,0.4);
}
.btn-wa-large svg { width: 22px; height: 22px; }
.btn-wa-large:hover { background: #128C7E; transform: translateY(-3px); }

/* ============ FOOTER ============ */
.footer {
  background: #2a1810;
  padding: 3rem 0 1rem;
  color: #faf6f1;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}
.footer-brand p { color: rgba(250,246,241,0.7); font-size: 0.9rem; margin-top: 1rem; }
.footer-links h4, .footer-qr h4 {
  color: #d4a574;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1rem;
  font-weight: 700;
}
.footer-links a, .footer-links span {
  display: block;
  color: rgba(250,246,241,0.8);
  text-decoration: none;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
  transition: 0.3s;
}
.footer-links a:hover { color: #d4a574; }
.qr-code {
  width: 120px;
  height: 120px;
  background: #fff;
  border-radius: 12px;
  padding: 8px;
  margin-bottom: 0.8rem;
}
.qr-code img { width: 100%; height: 100%; border-radius: 6px; }
.qr-text { color: rgba(250,246,241,0.6); font-size: 0.8rem; }
.footer-bottom {
  border-top: 1px solid rgba(212,165,116,0.2);
  padding-top: 1.5rem;
  text-align: center;
  color: rgba(250,246,241,0.5);
  font-size: 0.85rem;
}

/* ============ FAB WHATSAPP ============ */
.fab-wa {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25D366;
  display: grid;
  place-items: center;
  text-decoration: none;
  box-shadow: 0 10px 30px rgba(37,211,102,0.5);
  z-index: 99;
  transition: 0.3s;
  animation: pulse 2s infinite;
}
.fab-wa svg { width: 30px; height: 30px; color: #fff; }
.fab-wa:hover { transform: scale(1.1); }
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.7); }
  70% { box-shadow: 0 0 0 20px rgba(37,211,102,0); }
  100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
}

/* ============ RESPONSIVE ============ */
@media(max-width: 768px) {
  .hero-inner { grid-template-columns: 1fr; text-align: center; }
  .hero-bg { width: 100%; clip-path: none; opacity: 0.3; }
  .hero-subtitle { margin-inline: auto; }
  .hero-cta { justify-content: center; }
  .hero-stats { justify-content: center; }
  .hero-visual { margin-top: 2rem; }
  .hero-circle { width: 280px; height: 280px; }
  .hero-img { width: 260px; height: 260px; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); }
  .menu-item { grid-template-columns: 60px 1fr auto; gap: 0.8rem; }
  .menu-item-img { width: 60px; height: 60px; }
}

@media(min-width: 768px) {
  .features-grid { grid-template-columns: repeat(3, 1fr); }
  .testimonials-grid { grid-template-columns: repeat(3, 1fr); }
  .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr; }
  .gallery-grid { grid-template-columns: repeat(4, 1fr); }
  .gallery-grid img { height: 250px; }
}
