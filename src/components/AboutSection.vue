<template>
  <section id="about" class="about" ref="sectionEl">
    <div class="container">
      <div class="about__grid">
        <div class="about__image">
          <div class="about__frame"></div>
          <div class="about__frame-accent"></div>
          <div class="about__frame-label">Elyx Atelier</div>
        </div>
        <div class="about__text">
          <p class="about__sub">About</p>
          <h2 class="about__title">Designed in Silence</h2>
          <p class="about__lead">Elyx Studio was founded on a simple belief — that clothing should not shout.</p>
          <div class="about__body">
            <p>We work with a small network of ateliers across Europe, selecting mills that share our obsession with hand-feel and drape. Every pattern is tested, worn, and refined until it earns its place. We do not chase seasons. We build archetypes — pieces that remain relevant long after the industry has moved on.</p>
          </div>
        </div>
      </div>

      <div class="about__divider"></div>

      <div class="about__founder">
        <div class="about__founder-visual">
          <div class="about__founder-frame">
            <span class="about__founder-mono">E</span>
          </div>
        </div>
        <div class="about__founder-text">
          <p class="about__founder-label">Founder &amp; Creative Director</p>
          <h3 class="about__founder-name">Elyx</h3>
          <p class="about__founder-bio">With a background in architecture and tailoring, Elyx founded the studio to bridge the gap between structural precision and organic comfort. Each collection begins with fabric — touching, draping, letting the material lead.</p>
          <p class="about__founder-bio">"I believe in garments that earn their keep. Pieces you reach for without thinking, that grow softer and more personal with every wear. That is the only luxury that matters."</p>
        </div>
      </div>

      <div class="about__divider"></div>

      <div class="about__values">
        <h3 class="about__values-title">What We Stand For</h3>
        <div class="about__values-grid">
          <div v-for="v in values" :key="v.title" class="value">
            <span class="value__num">{{ v.num }}</span>
            <h4 class="value__title">{{ v.title }}</h4>
            <p class="value__desc">{{ v.desc }}</p>
          </div>
        </div>
      </div>

      <div class="about__stats">
        <div class="about__stat">
          <span class="about__num">20+</span>
          <span class="about__label">Collections</span>
        </div>
        <div class="about__stat">
          <span class="about__num">12</span>
          <span class="about__label">Ateliers</span>
        </div>
        <div class="about__stat">
          <span class="about__num">06</span>
          <span class="about__label">Countries</span>
        </div>
        <div class="about__stat">
          <span class="about__num">100%</span>
          <span class="about__label">Natural Fibers</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const sectionEl = ref(null)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { e.target.classList.add('about--in'); obs.unobserve(e.target) } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})

const values = [
  {
    num: '01',
    title: 'Material First',
    desc: 'Every design starts with the fabric. We source from family-run mills across Italy, Japan, and Scotland that have been weaving for generations.',
  },
  {
    num: '02',
    title: 'Slow Making',
    desc: 'A single piece can take months to perfect. We sample, wear-test, and iterate until the silhouette feels inevitable.',
  },
  {
    num: '03',
    title: 'Enduring Form',
    desc: 'We do not follow trends. Our shapes are distilled — stripped of excess — so they remain relevant for years, not seasons.',
  },
  {
    num: '04',
    title: 'Quiet Luxury',
    desc: 'No logos. No signatures. The craftsmanship speaks for itself. Luxury is in the hand-feel, the drape, the way a garment settles on the body.',
  },
]
</script>

<style scoped>
.about {
  padding: 100px 0;
  background: var(--bg-alt);
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.about--in {
  opacity: 1;
  transform: translateY(0);
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.about__image {
  display: flex;
  justify-content: center;
  position: relative;
}

.about__frame {
  width: 100%;
  max-width: 400px;
  aspect-ratio: 4 / 5;
  background: linear-gradient(200deg, #d6d3d1, #e7e5e4);
  position: relative;
  z-index: 1;
}

.about__frame-accent {
  position: absolute;
  top: -14px;
  left: -14px;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 4 / 5;
  border: 1px solid var(--border);
  z-index: 0;
}

.about__frame-label {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  background: var(--card-bg);
  padding: 6px 16px;
  border-radius: 2px;
  z-index: 2;
  white-space: nowrap;
}

.about__text {
  max-width: 500px;
}

.about__sub {
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.about__title {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}

.about__lead {
  font-size: 1rem;
  color: var(--text);
  font-weight: 400;
  line-height: 1.7;
  margin-bottom: 16px;
}

.about__body p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.8;
}

.about__divider {
  width: 100%;
  height: 1px;
  background: var(--border);
  margin: 60px 0;
}

.about__founder {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 60px;
  align-items: center;
}

.about__founder-visual {
  display: flex;
  justify-content: center;
}

.about__founder-frame {
  width: 200px;
  height: 240px;
  background: linear-gradient(160deg, var(--border), #c4c2c0);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.about__founder-frame::after {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(255,255,255,0.25);
}

.about__founder-mono {
  font-family: var(--font-serif);
  font-size: 4rem;
  font-style: italic;
  color: rgba(255,255,255,0.35);
}

.about__founder-text {
  max-width: 500px;
}

.about__founder-label {
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.about__founder-name {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 400;
  letter-spacing: -0.01em;
  margin-bottom: 16px;
}

.about__founder-bio {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.8;
  margin-bottom: 12px;
}

.about__founder-bio:last-child {
  font-style: italic;
  padding-left: 16px;
  border-left: 2px solid var(--border);
}

.about__values {
  margin-bottom: 48px;
}

.about__values-title {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 400;
  margin-bottom: 32px;
  letter-spacing: -0.01em;
}

.about__values-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.value {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.value__num {
  font-family: var(--font-serif);
  font-size: 0.85rem;
  color: var(--text-muted);
  font-style: italic;
}

.value__title {
  font-size: 0.95rem;
  font-weight: 500;
}

.value__desc {
  font-size: 0.82rem;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.7;
}

.about__stats {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 32px 0 0;
  border-top: 1px solid var(--border);
}

.about__stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: center;
}

.about__num {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  color: var(--text);
}

.about__label {
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
}

@media (max-width: 900px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .about__text { max-width: 100%; }

  .about__founder {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .about__founder-text { max-width: 100%; }

  .about__founder-bio:last-child {
    padding-left: 0;
    border-left: none;
    padding-top: 8px;
    border-top: 1px solid var(--border);
  }

  .about__values-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .about__stats {
    flex-wrap: wrap;
    gap: 24px;
  }

  .about__stat { flex: 1; min-width: 80px; }
}

@media (max-width: 500px) {
  .about__values-grid { grid-template-columns: 1fr; }
}
</style>
