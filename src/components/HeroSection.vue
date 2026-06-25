<template>
  <section class="hero">
    <div class="hero__bg">
      <div class="hero__shape hero__shape--1"></div>
      <div class="hero__shape hero__shape--2"></div>
      <div class="hero__line hero__line--v"></div>
      <div class="hero__line hero__line--h"></div>
    </div>
    <div class="hero__content container">
      <div class="hero__text">
        <span class="hero__label">Elyx Studio</span>
        <h1 class="hero__title">
          <span class="hero__word">Where</span>
          <span class="hero__word">Fabric</span>
          <span class="hero__word hero__word--alt">Meets</span>
          <span class="hero__word hero__word--last">Form</span>
        </h1>
        <p class="hero__desc">Timeless silhouettes crafted for the modern wardrobe. Minimal. Intentional. Uncompromising.</p>
        <div class="hero__actions">
          <a href="#collections" class="hero__btn hero__btn--primary">Shop Now</a>
          <a href="#about" class="hero__btn hero__btn--ghost">Our Story</a>
        </div>
      </div>
      <div class="hero__visual">
        <div class="hero__frame">
          <div class="hero__monogram">E</div>
          <div class="hero__accent"></div>
        </div>
        <div class="hero__pill">EST. 2026</div>
      </div>
    </div>
    <div class="hero__scroll">
      <span class="hero__scroll-text">Scroll</span>
      <span class="hero__scroll-line"></span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 120px 0 100px;
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero__shape {
  position: absolute;
  border-radius: 50%;
}

.hero__shape--1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, var(--border) 0%, transparent 65%);
  top: -200px;
  right: -80px;
  animation: drift 18s ease-in-out infinite;
}

.hero__shape--2 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, var(--border) 0%, transparent 65%);
  bottom: -100px;
  left: 10%;
  animation: drift 22s ease-in-out infinite reverse;
}

@keyframes drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(20px, -20px) scale(1.03); }
}

.hero__line {
  position: absolute;
  background: var(--border);
}

.hero__line--v {
  width: 1px;
  height: 200px;
  top: 60px;
  right: 15%;
  opacity: 0.4;
}

.hero__line--h {
  width: 120px;
  height: 1px;
  bottom: 160px;
  right: 25%;
  opacity: 0.4;
}

.hero__content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero__text {
  max-width: 500px;
}

.hero__label {
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--text-muted);
  display: block;
  margin-bottom: 24px;
}

.hero__title {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 20px;
}

.hero__word {
  font-family: var(--font-serif);
  font-size: clamp(2.8rem, 7vw, 4.8rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.03em;
  opacity: 0;
  animation: wordIn 0.7s ease-out forwards;
}

.hero__word:nth-child(1) { animation-delay: 0.1s; }
.hero__word:nth-child(2) { animation-delay: 0.25s; }
.hero__word:nth-child(3) { animation-delay: 0.4s; }
.hero__word:nth-child(4) { animation-delay: 0.55s; }

.hero__word--alt {
  font-style: italic;
  font-weight: 400;
  color: var(--text-muted);
}

.hero__word--last {
  font-weight: 400;
}

@keyframes wordIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero__desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.7;
  margin-bottom: 36px;
  max-width: 380px;
  opacity: 0;
  animation: fadeUp 0.6s ease-out 0.7s forwards;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  opacity: 0;
  animation: fadeUp 0.6s ease-out 0.85s forwards;
}

.hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 32px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-radius: 2px;
  transition: var(--transition);
}

.hero__btn--primary {
  background: var(--text);
  color: var(--bg);
  border: none;
}

.hero__btn--primary:hover {
  background: var(--accent-hover);
}

.hero__btn--ghost {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
}

.hero__btn--ghost:hover {
  border-color: var(--text);
  background: var(--text);
  color: var(--bg);
}

.hero__visual {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  opacity: 0;
  animation: fadeUp 0.8s ease-out 0.4s forwards;
}

.hero__frame {
  width: 340px;
  height: 440px;
  background: linear-gradient(145deg, var(--border), #c4c2c0);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.hero__frame::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(255,255,255,0.25);
}

.hero__accent {
  position: absolute;
  bottom: -12px;
  right: -12px;
  width: 80px;
  height: 80px;
  border: 1px solid var(--border);
  z-index: -1;
}

.hero__monogram {
  font-family: var(--font-serif);
  font-size: 6rem;
  font-weight: 400;
  font-style: italic;
  color: rgba(255,255,255,0.45);
  position: relative;
  z-index: 1;
}

.hero__pill {
  position: absolute;
  bottom: -18px;
  left: -18px;
  padding: 6px 16px;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  background: var(--text);
  color: var(--bg);
  border-radius: 2px;
  z-index: 2;
}

.hero__scroll {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.3;
  animation: fadeUp 0.6s ease-out 1s forwards;
}

.hero__scroll-text {
  font-size: 0.6rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.hero__scroll-line {
  width: 1px;
  height: 32px;
  background: var(--text-muted);
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {
  0%, 100% { opacity: 0.3; transform: scaleY(1); }
  50% { opacity: 1; transform: scaleY(1.3); }
}

@media (max-width: 900px) {
  .hero__content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__text { margin: 0 auto; }
  .hero__desc { margin: 0 auto 36px; }
  .hero__actions { justify-content: center; }

  .hero__frame { width: 240px; height: 320px; }
  .hero__accent { width: 60px; height: 60px; bottom: -10px; right: -10px; }
  .hero__pill { bottom: -14px; left: -14px; }
  .hero__line--v, .hero__line--h { display: none; }
}
</style>
