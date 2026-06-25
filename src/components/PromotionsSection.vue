<template>
  <section class="promo">
    <div class="container">
      <div class="promo__header">
        <p class="promo__sub">Offers</p>
        <h2 class="promo__title">Current Editions</h2>
      </div>
      <div class="promo__grid">
        <div class="promo__card promo__card--dark" ref="el1">
          <span class="promo__tag">Bundle</span>
          <h3 class="promo__card-title">The Dawn Edit</h3>
          <p class="promo__desc">Linen Overshirt + Field Shirt + Bucket Hat. Save 15%.</p>
          <p class="promo__price">$580 <span class="promo__original">$665</span></p>
          <a href="#collections" class="promo__cta">Shop Bundle</a>
        </div>
        <div class="promo__card promo__card--light" ref="el2">
          <span class="promo__tag promo__tag--outline">Early Access</span>
          <h3 class="promo__card-title">Pre-Order Ember</h3>
          <p class="promo__desc">Be the first to wear the new season. Free shipping on all pre-orders.</p>
          <p class="promo__code">Use code EARLY26</p>
          <a href="#collections" class="promo__cta">Pre-Order Now</a>
        </div>
        <div class="promo__card promo__card--accent" ref="el3">
          <span class="promo__tag">Archive</span>
          <h3 class="promo__card-title">Last Pieces</h3>
          <p class="promo__desc">Limited-run accessories from our Archive collection. Once they are gone, they are gone.</p>
          <p class="promo__price">From $85</p>
          <a href="#collections" class="promo__cta">View Archive</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const el1 = ref(null)
const el2 = ref(null)
const el3 = ref(null)

function observe(el) {
  if (!el) return
  const obs = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('promo__card--in')
        obs.unobserve(entry.target)
      }
    },
    { threshold: 0.2 }
  )
  obs.observe(el)
}

onMounted(() => {
  observe(el1.value)
  observe(el2.value)
  observe(el3.value)
})
</script>

<style scoped>
.promo {
  padding: 80px 0;
  background: var(--bg);
}

.promo__header {
  margin-bottom: 40px;
}

.promo__sub {
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.promo__title {
  font-family: var(--font-serif);
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 400;
  letter-spacing: -0.02em;
}

.promo__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  background: var(--border);
}

.promo__card {
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  background: var(--bg);
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.promo__card:nth-child(1) { transition-delay: 0s; }
.promo__card:nth-child(2) { transition-delay: 0.1s; }
.promo__card:nth-child(3) { transition-delay: 0.2s; }

.promo__card--in {
  opacity: 1;
  transform: translateY(0);
}

.promo__card--dark { background: #1c1917; }
.promo__card--light { background: var(--bg-alt); }
.promo__card--accent { background: var(--border); }

.promo__tag {
  font-size: 0.65rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  padding: 4px 12px;
  background: rgba(255,255,255,0.1);
  color: var(--text-muted);
  border-radius: 2px;
}

.promo__tag--outline {
  background: transparent;
  border: 1px solid var(--border);
}

.promo__card--dark .promo__tag {
  color: rgba(255,255,255,0.5);
  background: rgba(255,255,255,0.05);
}

.promo__card-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: -0.01em;
}

.promo__card--dark .promo__card-title { color: #fafaf9; }

.promo__desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.6;
}

.promo__card--dark .promo__desc { color: rgba(255,255,255,0.55); }

.promo__price {
  font-size: 1.1rem;
  font-weight: 500;
  margin-top: 4px;
}

.promo__card--dark .promo__price { color: #fafaf9; }

.promo__original {
  text-decoration: line-through;
  color: var(--text-muted);
  font-weight: 300;
  font-size: 0.9rem;
  margin-left: 6px;
}

.promo__code {
  font-size: 0.78rem;
  font-family: var(--font-serif);
  font-style: italic;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

.promo__cta {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text);
  border-bottom: 1px solid var(--text);
  padding-bottom: 2px;
  margin-top: 8px;
  transition: opacity var(--transition);
}

.promo__card--dark .promo__cta {
  color: #fafaf9;
  border-color: rgba(255,255,255,0.3);
}

.promo__cta:hover { opacity: 0.6; }

@media (max-width: 800px) {
  .promo__grid { grid-template-columns: 1fr; gap: 1px; }
}
</style>
