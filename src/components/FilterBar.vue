<script setup lang="ts">
import { Search } from 'lucide-vue-next'

defineProps<{
  statusOptions: readonly string[]
}>()

const searchText = defineModel<string>('searchText', { required: true })
const statusFilter = defineModel<string>('statusFilter', { required: true })
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-3 mb-6">
    <!-- Busca por nome -->
    <div class="relative flex-1">
      <Search
        class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        :size="18"
      />
      <input
        v-model="searchText"
        type="text"
        placeholder="Buscar por cliente..."
        class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
    </div>

    <!-- Filtro por status -->
    <div class="flex gap-2 flex-wrap">
      <button
        v-for="status in statusOptions"
        :key="status"
        @click="statusFilter = status"
        :class="[
          'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer',
          statusFilter === status
            ? 'bg-blue-600 text-white shadow-sm'
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50',
        ]"
      >
        {{ status }}
      </button>
    </div>
  </div>
</template>
