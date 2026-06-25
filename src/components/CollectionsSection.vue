<template>
  <section id="collections" class="collections" ref="sectionEl">
    <div class="container">
      <div class="collections__header">
        <p class="collections__overline">Shop</p>
        <h2 class="section-title">The Collection</h2>
        <div class="collections__filters">
          <button
            v-for="f in filters"
            :key="f.key"
            :class="['collections__filter', { 'collections__filter--active': activeFilter === f.key }]"
            @click="activeFilter = f.key"
          >
            {{ f.label }}
          </button>
        </div>
      </div>
      <div class="collections__grid">
        <article v-for="(product, i) in filtered" :key="product.id" class="card" :style="{ '--i': i }">
          <div class="card__image">
            <div class="card__placeholder">
              <span class="card__monogram">{{ product.monogram }}</span>
              <span class="card__badge">{{ product.tag }}</span>
            </div>
          </div>
          <div class="card__body">
            <p class="card__collection">{{ product.collection }}</p>
            <h3 class="card__title">{{ product.name }}</h3>
            <p class="card__price">${{ product.price }}</p>
            <div class="card__sizes">
              <button
                v-for="s in product.sizes"
                :key="s"
                :class="['card__size', { 'card__size--on': selectedSize[product.id] === s }]"
                @click="selectedSize[product.id] = s"
              >
                {{ s }}
              </button>
            </div>
            <button
              class="card__add"
              :disabled="!selectedSize[product.id]"
              @click="addToCart(product)"
            >
              {{ !selectedSize[product.id] ? 'Select Size' : product.type === 'preorder' ? 'Pre-Order' : 'Add to Cart' }}
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { products } from '../data/products.js'
import { useCart } from '../stores/cart.js'

const { addItem, toggleCart } = useCart()

const sectionEl = ref(null)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { e.target.classList.add('collections--in'); obs.unobserve(e.target) } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})

const activeFilter = ref('all')
const filters = [
  { key: 'all', label: 'All' },
  { key: 'Dawn', label: 'Dawn' },
  { key: 'Ember', label: 'Ember' },
  { key: 'Monolith', label: 'Monolith' },
  { key: 'Archive', label: 'Archive' },
]

const filtered = computed(() => {
  if (activeFilter.value === 'all') return products
  return products.filter((p) => p.collection === activeFilter.value)
})

const selectedSize = reactive({})

function addToCart(product) {
  const size = selectedSize[product.id]
  if (!size) return
  addItem(product, size)
  selectedSize[product.id] = undefined
  toggleCart()
}
</script>

<style scoped>
.collections {
  padding: 100px 0;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.collections--in {
  opacity: 1;
  transform: translateY(0);
}

.collections__header {
  margin-bottom: 48px;
}

.collections__overline {
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.collections__filters {
  display: flex;
  gap: 4px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.collections__filter {
  padding: 6px 16px;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  transition: color var(--transition);
}

.collections__filter:hover {
  color: var(--text);
}

.collections__filter--active {
  color: var(--text);
  background: var(--bg-alt);
  border-radius: 2px;
}

.collections__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.card {
  opacity: 0;
  animation: fadeIn 0.5s ease-out forwards;
  animation-delay: calc(var(--i) * 0.06s);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

.card__image {
  margin-bottom: 16px;
  overflow: hidden;
}

.card__placeholder {
  width: 100%;
  aspect-ratio: 3 / 4;
  background: linear-gradient(160deg, #ecebea, #d6d3d1);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: opacity 0.5s ease;
}

.card:hover .card__placeholder {
  opacity: 0.85;
}

.card__monogram {
  font-family: var(--font-serif);
  font-size: 2.4rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.3);
}

.card__badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--card-bg);
  color: var(--text);
  border-radius: 1px;
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card__collection {
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.card__title {
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.card__price {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.card__sizes {
  display: flex;
  gap: 4px;
  margin-top: 6px;
  flex-wrap: wrap;
}

.card__size {
  padding: 4px 12px;
  font-size: 0.7rem;
  font-family: var(--font-sans);
  border: 1px solid var(--border);
  background: none;
  cursor: pointer;
  color: var(--text-secondary);
  transition: var(--transition);
  border-radius: 1px;
}

.card__size:hover {
  border-color: var(--text-muted);
  color: var(--text);
}

.card__size--on {
  background: var(--text);
  color: var(--bg);
  border-color: var(--text);
}

.card__add {
  margin-top: 10px;
  width: 100%;
  padding: 10px;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--text);
  color: var(--bg);
  border: none;
  cursor: pointer;
  transition: opacity var(--transition);
  border-radius: 1px;
}

.card__add:hover:not(:disabled) {
  opacity: 0.85;
}

.card__add:disabled {
  background: var(--border);
  color: var(--text-muted);
  cursor: default;
}

@media (max-width: 1000px) {
  .collections__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 700px) {
  .collections__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 450px) {
  .collections__grid {
    grid-template-columns: 1fr;
  }
}
</style>
