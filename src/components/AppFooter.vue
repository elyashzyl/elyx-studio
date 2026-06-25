<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <p class="footer__copy">© {{ year }} Elyx Studio</p>
        <div class="footer__links">
          <a href="#" class="footer__link">Instagram</a>
          <a href="#" class="footer__link">Pinterest</a>
          <a href="#" class="footer__link">Mail</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding: 28px 0;
  border-top: 1px solid var(--border);
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer__copy {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.footer__links {
  display: flex;
  gap: 28px;
}

.footer__link {
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--transition);
}

.footer__link:hover {
  color: var(--text);
}

@media (max-width: 600px) {
  .footer__inner {
    flex-direction: column;
    gap: 14px;
    text-align: center;
  }
}
</style>
