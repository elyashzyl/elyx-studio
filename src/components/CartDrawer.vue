<template>
  <Teleport to="body">
    <transition name="overlay">
      <div v-if="state.open" class="cart-overlay" @click="closeCart"></div>
    </transition>
    <aside :class="['cart', { 'cart--open': state.open }]">
      <div class="cart__head">
        <h2 class="cart__title">{{ showCheckout ? 'Checkout' : 'Cart' }}</h2>
        <button class="cart__close" @click="showCheckout ? backToCart() : closeCart()" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M2 2l14 14M16 2L2 16"/>
          </svg>
        </button>
      </div>

      <template v-if="!showCheckout">
        <div v-if="state.items.length === 0" class="cart__empty">
          <p>Your cart is empty.</p>
        </div>
        <div v-else class="cart__body">
          <div v-for="item in state.items" :key="item.id + item.size" class="cart__item">
            <div class="cart__item-visual">
              <span class="cart__item-mono">{{ item.monogram }}</span>
            </div>
            <div class="cart__item-info">
              <p class="cart__item-name">{{ item.name }}</p>
              <p class="cart__item-meta">{{ item.collection }} · {{ item.size }}</p>
              <p v-if="item.type === 'preorder'" class="cart__item-badge">Pre-Order</p>
              <div class="cart__item-qty">
                <button class="cart__qty-btn" @click="updateQty(item.id, item.size, item.qty - 1)">−</button>
                <span class="cart__qty-val">{{ item.qty }}</span>
                <button class="cart__qty-btn" @click="updateQty(item.id, item.size, item.qty + 1)">+</button>
              </div>
            </div>
            <div class="cart__item-total">
              <p>${{ (item.qty * item.price).toLocaleString() }}</p>
              <button class="cart__remove" @click="removeItem(item.id, item.size)">Remove</button>
            </div>
          </div>
        </div>
        <div v-if="state.items.length > 0" class="cart__foot">
          <div v-if="hasPreorder" class="cart__note">Pre-order items ship separately.</div>
          <div class="cart__total">
            <span>Total</span>
            <span>${{ totalPrice.toLocaleString() }}</span>
          </div>
          <button class="cart__checkout" @click="showCheckout = true">Checkout</button>
        </div>
      </template>

      <template v-else>
        <div class="cart__body">
          <form class="checkout" @submit.prevent="placeOrder">
            <div class="checkout__field">
              <label class="checkout__label">Full Name</label>
              <input v-model="checkout.name" type="text" class="checkout__input" placeholder="Jane Doe" required />
            </div>
            <div class="checkout__field">
              <label class="checkout__label">Email</label>
              <input v-model="checkout.email" type="email" class="checkout__input" placeholder="jane@example.com" required />
            </div>
            <div class="checkout__field">
              <label class="checkout__label">Phone</label>
              <input v-model="checkout.phone" type="tel" class="checkout__input" placeholder="+1 234 567 890" />
            </div>
            <div class="checkout__field">
              <label class="checkout__label">Shipping Address</label>
              <input v-model="checkout.address" type="text" class="checkout__input" placeholder="Street, City, Postal Code" required />
            </div>
            <div class="checkout__row">
              <div class="checkout__field">
                <label class="checkout__label">Country</label>
                <input v-model="checkout.country" type="text" class="checkout__input" placeholder="Country" required />
              </div>
              <div class="checkout__field">
                <label class="checkout__label">Zip Code</label>
                <input v-model="checkout.zip" type="text" class="checkout__input" placeholder="ZIP" required />
              </div>
            </div>
            <div class="checkout__field">
              <label class="checkout__label">Order Notes <span class="checkout__optional">(optional)</span></label>
              <textarea v-model="checkout.notes" class="checkout__input checkout__textarea" placeholder="Any special requests..."></textarea>
            </div>
            <div class="checkout__summary">
              <div v-for="item in state.items" :key="item.id + item.size" class="checkout__summary-item">
                <span>{{ item.name }} × {{ item.qty }}</span>
                <span>${{ (item.qty * item.price).toLocaleString() }}</span>
              </div>
            </div>
            <div class="checkout__total">
              <span>Total</span>
              <span>${{ totalPrice.toLocaleString() }}</span>
            </div>
            <button type="submit" class="cart__checkout" :disabled="placing">
              {{ placing ? 'Placing Order...' : 'Place Order' }}
            </button>
            <p v-if="placed" class="checkout__placed">Order placed! Redirecting...</p>
          </form>
        </div>
      </template>
    </aside>
  </Teleport>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useCart } from '../stores/cart.js'

const { state, totalPrice, hasPreorder, updateQty, removeItem, closeCart, clearCart } = useCart()

const showCheckout = ref(false)
const placing = ref(false)
const placed = ref(false)

const checkout = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  country: '',
  zip: '',
  notes: '',
})

function backToCart() {
  showCheckout.value = false
}

function placeOrder() {
  placing.value = true
  const items = state.items
    .map((i) => `• ${i.name} (${i.collection}) · Size ${i.size} × ${i.qty} = $${(i.qty * i.price).toLocaleString()}${i.type === 'preorder' ? ' [PRE-ORDER]' : ''}`)
    .join('\n')

  const body = [
    `Customer: ${checkout.name}`,
    `Email: ${checkout.email}`,
    `Phone: ${checkout.phone || '—'}`,
    '',
    '--- Shipping Address ---',
    checkout.address,
    `${checkout.country} · ${checkout.zip}`,
    '',
    '--- Order ---',
    items,
    '',
    `Total: $${totalPrice.value.toLocaleString()}`,
    '',
    checkout.notes ? `Notes: ${checkout.notes}` : '',
    '',
    '---',
    'Order from elyx-studio.com',
  ]
    .filter(Boolean)
    .join('\n')

  window.location.href = `mailto:orders@elyxstudio.com?subject=New Order — ${checkout.name}&body=${encodeURIComponent(body)}`

  placing.value = false
  placed.value = true
  setTimeout(() => {
    clearCart()
    showCheckout.value = false
    placed.value = false
    Object.assign(checkout, { name: '', email: '', phone: '', address: '', country: '', zip: '', notes: '' })
    closeCart()
  }, 1500)
}
</script>

<style scoped>
.overlay-enter-active { transition: opacity 0.3s ease; }
.overlay-leave-active { transition: opacity 0.2s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.25);
  z-index: 2000;
}

.cart {
  position: fixed;
  top: 0;
  right: 0;
  width: 420px;
  max-width: 100vw;
  height: 100vh;
  background: var(--card-bg);
  z-index: 2001;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  border-left: 1px solid var(--border);
}

.cart--open { transform: translateX(0); }

.cart__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}

.cart__title { font-size: 0.95rem; font-weight: 500; }

.cart__close {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
}
.cart__close:hover { color: var(--text); }

.cart__empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 300;
}

.cart__body { flex: 1; overflow-y: auto; padding: 12px 24px; }

.cart__item {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}
.cart__item:last-child { border-bottom: none; }

.cart__item-visual {
  width: 56px;
  height: 72px;
  background: linear-gradient(160deg, #e7e5e4, #d6d3d1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cart__item-mono {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-style: italic;
  color: rgba(255,255,255,0.4);
}

.cart__item-info { flex: 1; min-width: 0; }
.cart__item-name { font-size: 0.85rem; font-weight: 500; }
.cart__item-meta { font-size: 0.75rem; color: var(--text-muted); margin-top: 1px; }
.cart__item-badge { font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-hover); margin-top: 4px; }

.cart__item-qty { display: flex; align-items: center; gap: 10px; margin-top: 6px; }

.cart__qty-btn {
  width: 22px; height: 22px;
  border: 1px solid var(--border);
  background: none;
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  border-radius: 1px;
}
.cart__qty-btn:hover { border-color: var(--text-muted); }
.cart__qty-val { font-size: 0.8rem; min-width: 14px; text-align: center; }

.cart__item-total { text-align: right; font-size: 0.85rem; white-space: nowrap; }

.cart__remove {
  display: block; margin-top: 4px;
  background: none; border: none;
  font-size: 0.68rem; color: var(--text-muted);
  cursor: pointer; transition: color var(--transition);
}
.cart__remove:hover { color: var(--text); }

.cart__foot {
  padding: 20px 24px;
  border-top: 1px solid var(--border);
}

.cart__note {
  font-size: 0.72rem; color: var(--text-muted);
  margin-bottom: 12px; line-height: 1.5;
}

.cart__total {
  display: flex; justify-content: space-between;
  font-size: 0.95rem; font-weight: 500; margin-bottom: 14px;
}

.cart__checkout {
  width: 100%; padding: 12px;
  font-family: var(--font-sans);
  font-size: 0.75rem; letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--text); color: var(--bg);
  border: none; cursor: pointer;
  transition: opacity var(--transition);
  border-radius: 1px;
}
.cart__checkout:hover:not(:disabled) { opacity: 0.85; }
.cart__checkout:disabled { opacity: 0.4; cursor: default; }

.checkout {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 4px;
}

.checkout__field { display: flex; flex-direction: column; gap: 4px; }

.checkout__label {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.checkout__optional {
  font-weight: 300;
  text-transform: none;
  letter-spacing: 0;
  color: var(--text-muted);
}

.checkout__input {
  width: 100%; padding: 10px 14px;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 2px;
  color: var(--text);
  transition: border-color var(--transition);
  outline: none;
}
.checkout__input::placeholder { color: var(--text-muted); font-weight: 300; }
.checkout__input:focus { border-color: var(--accent-hover); }

.checkout__row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.checkout__textarea { resize: vertical; min-height: 64px; }

.checkout__summary {
  padding: 12px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.checkout__summary-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.checkout__total {
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  font-weight: 500;
}

.checkout__placed {
  text-align: center;
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-style: italic;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
