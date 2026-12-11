<script setup lang="ts">
import {
  CalendarClock,
  DatabaseBackup,
  Package,
  Printer,
  Ruler,
  Settings,
} from "lucide-vue-next"
import { RouterLink } from "vue-router"
const items = [
  { to: "/products", label: "Produk", icon: Package },
  { to: "/settings/units", label: "Satuan produk", icon: Ruler },
  { to: "/cashier", label: "Sesi kasir", icon: CalendarClock },
  { to: "/printer", label: "Printer", icon: Printer },
  { to: "/settings/backup", label: "Cadangan data", icon: DatabaseBackup },
  { to: "/settings", label: "Setelan", icon: Settings },
] as const
</script>
<template>
  <section aria-labelledby="store-management-heading" class="space-y-3">
    <h2 id="store-management-heading" class="text-base font-semibold">
      Kelola toko
    </h2>
    <nav
      aria-label="Kelola toko"
      class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
    >
      <RouterLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="flex min-h-12 min-w-0 items-center gap-3 bg-card px-4 py-3 text-sm font-medium transition-colors hover:bg-accent"
      >
        <component
          :is="item.icon"
          aria-hidden="true"
          class="size-4 shrink-0 text-muted-foreground"
        />
        <span class="truncate">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </section>
</template>
