<script setup lang="ts">
import { useOrders } from './composables/useOrders'
import FilterBar from './components/FilterBar.vue'
import OrderTable from './components/OrderTable.vue'
import { Package } from 'lucide-vue-next'

const { searchText, statusFilter, filteredOrders, markAsSent, STATUS_OPTIONS } = useOrders()
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <div class="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex items-center gap-3 mb-8">
        <div class="p-2.5 bg-blue-600 rounded-xl text-white">
          <Package :size="24" />
        </div>
        <div>
          <h1 class="text-xl font-bold text-slate-800">Painel de Pedidos</h1>
          <p class="text-sm text-slate-500">Pedidos do dia &mdash; {{ filteredOrders.length }} resultado(s)</p>
        </div>
      </div>

      <!-- Filtros -->
      <FilterBar
        v-model:search-text="searchText"
        v-model:status-filter="statusFilter"
        :status-options="STATUS_OPTIONS"
      />

      <!-- Tabela -->
      <OrderTable :orders="filteredOrders" @send="markAsSent" />
    </div>
  </div>
</template>
