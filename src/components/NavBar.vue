<template>
  <nav :class="['nav', { 'nav--on': on }]">
    <div class="nav__inner container">
      <a href="#" class="nav__logo">
        <img src="/image/elyx logo dark.png" alt="Elyx Studio" class="nav__logo-img nav__logo-img--light" />
        <img src="/image/elyx logo light.png" alt="Elyx Studio" class="nav__logo-img nav__logo-img--dark" />
      </a>
      <button class="nav__toggle" @click="open = !open" aria-label="Menu">
        <span :class="['nav__line', { 'nav__line--x': open }]"></span>
      </button>
      <ul :class="['nav__links', { 'nav__links--show': open }]">
        <li v-for="item in links" :key="item.label">
          <a :href="item.href" class="nav__link" @click="open = false">{{ item.label }}</a>
        </li>
        <li class="nav__mobile-theme">
          <button class="nav__theme" @click="toggle(); open = false" aria-label="Toggle theme">
            {{ theme === 'light' ? 'Dark' : 'Light' }}
          </button>
        </li>
      </ul>
      <div class="nav__actions">
        <button class="nav__theme nav__theme--desktop" @click="toggle" aria-label="Toggle theme">
          <svg v-if="theme === 'light'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="5"/>
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
        </button>
        <button class="nav__cart" @click="toggleCart" aria-label="Cart">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M3 1L6 16h11l3-12H6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="7" cy="18" r="1.5"/>
            <circle cx="16" cy="18" r="1.5"/>
          </svg>
          <span v-if="count > 0" class="nav__badge">{{ count }}</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useCart } from '../stores/cart.js'
import { useTheme } from '../stores/theme.js'

const { totalItems: count, toggleCart } = useCart()
const { theme, toggle } = useTheme()

const on = ref(false)
const open = ref(false)

const links = [
  { label: 'Shop', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const handleScroll = () => {
  on.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 18px 0;
  transition: var(--transition);
  background: transparent;
}

.nav--on {
  background: var(--nav-bg);
  backdrop-filter: blur(12px);
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__logo {
  display: flex;
  align-items: center;
}

.nav__logo-img {
  height: 28px;
  width: auto;
  display: block;
}

.nav__logo-img--dark {
  display: none;
}

[data-theme='dark'] .nav__logo-img--light {
  display: none;
}

[data-theme='dark'] .nav__logo-img--dark {
  display: block;
}

.nav__links {
  display: flex;
  list-style: none;
  gap: 36px;
}

.nav__link {
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
  transition: color var(--transition);
}

.nav__link:hover {
  color: var(--text);
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav__theme {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color var(--transition);
}

.nav__theme:hover {
  color: var(--text);
}

.nav__cart {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
  transition: color var(--transition);
}

.nav__cart:hover {
  color: var(--text);
}

.nav__badge {
  position: absolute;
  top: -3px;
  right: -5px;
  width: 16px;
  height: 16px;
  background: var(--text);
  color: var(--bg);
  font-size: 0.6rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.nav__toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  z-index: 1001;
}

.nav__line {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--text);
  transition: var(--transition);
  position: relative;
}

.nav__line::before,
.nav__line::after {
  content: '';
  position: absolute;
  width: 22px;
  height: 1.5px;
  background: var(--text);
  transition: var(--transition);
}

.nav__line::before { transform: translateY(-6px); }
.nav__line::after { transform: translateY(6px); }

.nav__line--x { background: transparent; }
.nav__line--x::before { transform: rotate(45deg); }
.nav__line--x::after { transform: rotate(-45deg); }

.nav__mobile-theme {
  display: none;
}

@media (max-width: 768px) {
  .nav__toggle {
    display: block;
    position: relative;
  }

  .nav__links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 260px;
    height: 100vh;
    background: var(--card-bg);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 28px;
    transition: right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    border-left: 1px solid var(--border);
  }

  .nav__links--show {
    right: 0;
  }

  .nav__link {
    font-size: 0.95rem;
  }

  .nav__actions {
    display: none;
  }

  .nav__mobile-theme {
    display: block;
    list-style: none;
  }

  .nav__mobile-theme .nav__theme {
    width: 100%;
    justify-content: center;
    padding: 10px 20px;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }
}
</style>
