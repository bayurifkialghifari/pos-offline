<script setup lang="ts">
import { formatTime } from "@/lib/datetime"
import { formatRupiah } from "@/lib/money"
import { useReportsStore } from "@/stores/reports"
import { Plus } from "lucide-vue-next"
import { computed } from "vue"
import { RouterLink } from "vue-router"
const reports = useReportsStore()
const recent = computed(() => reports.rangeSales.slice(0, 5))
</script>
<template>
  <section
    aria-labelledby="recent-activity-heading"
    class="min-w-0 rounded-3xl border border-border bg-card p-5"
  >
    <h3 id="recent-activity-heading" class="font-semibold">
      Aktivitas terbaru
    </h3>
    <div v-if="!recent.length" class="mt-3 rounded-2xl bg-muted/50 p-4">
      <p class="font-medium">Mulai penjualan pertama</p>
      <p class="mt-1 text-sm leading-relaxed text-muted-foreground">
        Tambahkan produk, lalu buka kasir. Transaksi selesai akan tampil di
        sini.
      </p>
      <RouterLink
        to="/products/new"
        class="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        ><Plus aria-hidden="true" class="size-4" />Tambahkan produk</RouterLink
      >
    </div>
    <ul v-else class="mt-2 divide-y divide-border">
      <li v-for="sale in recent" :key="sale.id">
        <RouterLink
          :to="'/transactions/' + sale.id"
          class="flex min-h-16 items-center gap-3 py-3"
        >
          <span
            aria-hidden="true"
            class="size-2 shrink-0 rounded-full"
            :class="sale.status === 'void' ? 'bg-destructive' : 'bg-success'"
          ></span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-medium">{{
              sale.number
            }}</span>
            <span class="mt-1 block text-xs text-muted-foreground"
              >{{ formatTime(sale.sold_at) }} ·
              {{ sale.status === "void" ? "Dibatalkan" : "Selesai" }}</span
            >
          </span>
          <strong
            class="max-w-[50%] shrink-0 break-words text-right text-xs tabular-nums sm:text-sm"
            >{{ formatRupiah(sale.total) }}</strong
          >
        </RouterLink>
      </li>
    </ul>
    <RouterLink
      to="/transactions"
      class="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
      >Semua transaksi</RouterLink
    >
  </section>
</template>
