<script setup lang="ts">
import type { Order } from '../types/Order'
import OrderRow from './OrderRow.vue'
import { PackageOpen } from 'lucide-vue-next'

defineProps<{
  orders: Order[]
}>()

const emit = defineEmits<{
  send: [id: number]
}>()
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-200">
            <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
            <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</th>
            <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Valor Total</th>
            <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Ação</th>
          </tr>
        </thead>
        <tbody>
          <OrderRow
            v-for="order in orders"
            :key="order.id"
            :order="order"
            @send="emit('send', $event)"
          />
        </tbody>
      </table>
    </div>

    <!-- Estado vazio -->
    <div
      v-if="orders.length === 0"
      class="flex flex-col items-center justify-center py-12 text-slate-400"
    >
      <PackageOpen :size="48" class="mb-3" />
      <p class="text-sm font-medium">Nenhum pedido encontrado</p>
      <p class="text-xs mt-1">Tente ajustar os filtros de busca.</p>
    </div>
  </div>
</template>
