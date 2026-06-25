<template>
  <section id="contact" class="contact" ref="sectionEl">
    <div class="container">
      <div class="contact__inner">
        <p class="contact__sub">Connect</p>
        <h2 class="contact__title">Get in Touch</h2>
        <p class="contact__desc">For wholesale, press, or simply to say hello — we read every message.</p>
        <form class="contact__form" @submit.prevent="handleSubmit">
          <div class="contact__row">
            <input v-model="form.name" type="text" placeholder="Name" class="contact__input" required />
            <input v-model="form.email" type="email" placeholder="Email" class="contact__input" required />
          </div>
          <select v-model="form.subject" class="contact__input contact__select" required>
            <option value="" disabled selected>Subject</option>
            <option value="general">General Inquiry</option>
            <option value="order">Order Question</option>
            <option value="wholesale">Wholesale</option>
            <option value="press">Press</option>
          </select>
          <textarea v-model="form.message" placeholder="Message" class="contact__input contact__textarea" rows="4" required></textarea>
          <button type="submit" class="contact__submit" :disabled="sending">
            {{ sending ? 'Sending...' : sent ? 'Sent ✓' : 'Send Message' }}
          </button>
        </form>
        <p v-if="sent" class="contact__thanks">Thank you. We will be in touch.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'

const sectionEl = ref(null)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { e.target.classList.add('contact--in'); obs.unobserve(e.target) } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})

const sending = ref(false)
const sent = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

function handleSubmit() {
  sending.value = true
  const body = `From: ${form.name} (${form.email})\nSubject: ${form.subject}\n\n${form.message}`
  window.location.href = `mailto:hello@elyxstudio.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  sending.value = false
  sent.value = true
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  setTimeout(() => { sent.value = false }, 4000)
}
</script>

<style scoped>
.contact {
  padding: 100px 0;
  background: var(--bg-alt);
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.contact--in {
  opacity: 1;
  transform: translateY(0);
}

.contact__inner {
  max-width: 540px;
  margin: 0 auto;
  text-align: center;
}

.contact__sub {
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.contact__title {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.contact__desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.7;
  max-width: 380px;
  margin: 0 auto 40px;
}

.contact__form {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.contact__input {
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 2px;
  color: var(--text);
  transition: border-color var(--transition);
  outline: none;
}

.contact__input::placeholder {
  color: var(--text-muted);
  font-weight: 300;
}

.contact__input:focus {
  border-color: var(--accent-hover);
}

.contact__select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%2378716c' d='M6 8L0 0h12z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  cursor: pointer;
}

.contact__textarea {
  resize: vertical;
  min-height: 100px;
}

.contact__submit {
  padding: 12px;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--text);
  color: var(--bg);
  border: none;
  cursor: pointer;
  transition: opacity var(--transition);
  border-radius: 2px;
}

.contact__submit:hover:not(:disabled) {
  opacity: 0.85;
}

.contact__submit:disabled {
  opacity: 0.5;
  cursor: default;
}

.contact__thanks {
  margin-top: 16px;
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
