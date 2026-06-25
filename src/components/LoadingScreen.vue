<template>
  <transition name="loader">
    <div v-if="visible" class="loader">
      <div class="loader__inner">
        <span class="loader__mono">E</span>
        <span class="loader__bar"></span>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const visible = ref(true)

onMounted(() => {
  setTimeout(() => {
    visible.value = false
  }, 1800)
})
</script>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loader__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.loader__mono {
  font-family: var(--font-serif);
  font-size: 5rem;
  font-style: italic;
  color: var(--text);
  animation: loaderMono 1.4s ease-in-out forwards;
  letter-spacing: 0.05em;
}

@keyframes loaderMono {
  0% { opacity: 0; transform: scale(0.6); }
  40% { opacity: 1; transform: scale(1); }
  70% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.8); }
}

.loader__bar {
  width: 40px;
  height: 1px;
  background: var(--text);
  animation: loaderBar 1.4s ease-in-out forwards;
}

@keyframes loaderBar {
  0% { width: 0; opacity: 0; }
  40% { width: 40px; opacity: 1; }
  70% { width: 40px; opacity: 1; }
  100% { width: 0; opacity: 0; }
}

.loader-leave-active {
  transition: opacity 0.6s ease;
}
.loader-leave-to {
  opacity: 0;
}
</style>
