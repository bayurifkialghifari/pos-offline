<script setup lang="ts">
import TrendChart from "@/components/organisms/reports/TrendChart.vue"
import { formatDate } from "@/lib/datetime"
import { formatRupiah } from "@/lib/money"
import { useReportsStore } from "@/stores/reports"
import { RouterLink } from "vue-router"
const reports = useReportsStore()
</script>
<template>
  <section
    aria-labelledby="sales-trend-heading"
    class="min-w-0 rounded-3xl border border-border bg-card p-5 md:p-6"
  >
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 id="sales-trend-heading" class="font-semibold">Tren penjualan</h3>
        <p class="mt-1 text-xs text-muted-foreground">
          {{ formatDate(reports.range.from) }} –
          {{ formatDate(reports.range.to) }}
        </p>
      </div>
      <RouterLink
        to="/reports"
        class="text-sm font-medium underline-offset-4 hover:underline"
        >Laporan lengkap</RouterLink
      >
    </div>
    <p
      class="mt-4 break-words text-xl font-semibold tracking-tight tabular-nums sm:text-2xl"
    >
      {{ formatRupiah(reports.salesSummary.total).replace(/\s/g, " ") }}
    </p>
    <p class="mt-1 text-sm text-muted-foreground">
      {{ reports.salesSummary.count }} transaksi dalam periode ini
    </p>
    <div class="mt-4">
      <TrendChart
        v-if="reports.hasChartData"
        :categories="reports.chart.categories"
        :series="reports.chart.series"
      />
      <p
        v-else
        class="rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground"
      >
        Penjualan dalam periode ini akan muncul di grafik setelah transaksi
        selesai.
      </p>
    </div>
  </section>
</template>
