import { reactive, computed } from 'vue'

const state = reactive({
  items: [],
  open: false,
})

export function useCart() {
  const totalItems = computed(() =>
    state.items.reduce((sum, item) => sum + item.qty, 0)
  )

  const totalPrice = computed(() =>
    state.items.reduce((sum, item) => sum + item.qty * item.price, 0)
  )

  const hasPreorder = computed(() =>
    state.items.some((item) => item.type === 'preorder')
  )

  function addItem(product, size, qty = 1) {
    const existing = state.items.find(
      (i) => i.id === product.id && i.size === size
    )
    if (existing) {
      existing.qty += qty
    } else {
      state.items.push({
        id: product.id,
        name: product.name,
        collection: product.collection,
        price: product.price,
        monogram: product.monogram,
        size,
        qty,
        type: product.type,
      })
    }
  }

  function updateQty(id, size, qty) {
    const item = state.items.find((i) => i.id === id && i.size === size)
    if (item) {
      if (qty <= 0) {
        removeItem(id, size)
      } else {
        item.qty = qty
      }
    }
  }

  function removeItem(id, size) {
    const idx = state.items.findIndex(
      (i) => i.id === id && i.size === size
    )
    if (idx !== -1) state.items.splice(idx, 1)
  }

  function toggleCart() {
    state.open = !state.open
  }

  function closeCart() {
    state.open = false
  }

  function clearCart() {
    state.items.splice(0)
  }

  return {
    state,
    totalItems,
    totalPrice,
    hasPreorder,
    addItem,
    updateQty,
    removeItem,
    toggleCart,
    closeCart,
    clearCart,
  }
}
