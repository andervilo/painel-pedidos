<script setup lang="ts">
import { Send } from 'lucide-vue-next'
import type { Order } from '../types/Order'

defineProps<{
  order: Order
}>()

const emit = defineEmits<{
  send: [id: number]
}>()

function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const statusClasses: Record<string, string> = {
  Pendente: 'bg-amber-100 text-amber-700',
  Enviado: 'bg-emerald-100 text-emerald-700',
  Cancelado: 'bg-red-100 text-red-700',
}
</script>

<template>
  <tr class="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
    <td class="px-4 py-3 text-sm text-slate-500 font-mono">#{{ order.id }}</td>
    <td class="px-4 py-3 text-sm text-slate-700 font-medium">{{ order.customerName }}</td>
    <td class="px-4 py-3 text-sm text-slate-700">{{ formatCurrency(order.totalValue) }}</td>
    <td class="px-4 py-3">
      <span
        :class="[
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
          statusClasses[order.status],
        ]"
      >
        {{ order.status }}
      </span>
    </td>
    <td class="px-4 py-3 text-center">
      <button
        v-if="order.status === 'Pendente'"
        @click="emit('send', order.id)"
        aria-label="Marcar pedido como enviado"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition-all duration-150 cursor-pointer"
      >
        <Send :size="14" />
        Enviar
      </button>
      <span v-else class="text-slate-300 text-xs">—</span>
    </td>
  </tr>
</template>
