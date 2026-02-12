import { ref, computed } from 'vue'
import type { Order } from '../types/Order'
import mockData from '../data/orders.json'

const STATUS_OPTIONS = ['Todos', 'Pendente', 'Enviado', 'Cancelado'] as const

export function useOrders() {
  // Copia os dados mockados para manter reatividade local sem mutar o JSON original
  const orders = ref<Order[]>(JSON.parse(JSON.stringify(mockData)))
  const searchText = ref('')
  const statusFilter = ref<string>('Todos')

  const filteredOrders = computed(() => {
    return orders.value.filter((order) => {
      const matchesName = order.customerName
        .toLowerCase()
        .includes(searchText.value.toLowerCase())
      const matchesStatus =
        statusFilter.value === 'Todos' || order.status === statusFilter.value
      return matchesName && matchesStatus
    })
  })

  function markAsSent(id: number) {
    const order = orders.value.find((o) => o.id === id)
    if (order && order.status === 'Pendente') {
      order.status = 'Enviado'
    }
  }

  return {
    orders,
    searchText,
    statusFilter,
    filteredOrders,
    markAsSent,
    STATUS_OPTIONS,
  }
}
