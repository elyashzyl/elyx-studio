import { ref, watch } from 'vue'

const theme = ref('light')

const stored = localStorage.getItem('elyx-theme')
if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  theme.value = 'dark'
}

document.documentElement.setAttribute('data-theme', theme.value)

export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  watch(theme, (val) => {
    document.documentElement.setAttribute('data-theme', val)
    localStorage.setItem('elyx-theme', val)
  })

  return { theme, toggle }
}
