<script setup lang="ts">
import { formatRupiah } from "@/lib/money"
import { useReportsStore } from "@/stores/reports"
import { computed } from "vue"
import { RouterLink } from "vue-router"
const reports = useReportsStore()
const average = computed(() =>
  reports.todaySalesSummary.count
    ? Math.round(
        reports.todaySalesSummary.total / reports.todaySalesSummary.count,
      )
    : 0,
)
</script>
<template>
  <div class="grid gap-3 md:gap-4 xl:grid-cols-12">
    <article
      aria-label="Penjualan hari ini"
      class="min-w-0 rounded-3xl bg-featured p-5 text-featured-foreground md:p-6 xl:col-span-7"
    >
      <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h3 class="text-sm font-semibold">Penjualan hari ini</h3>
        <RouterLink
          to="/reports"
          class="text-sm font-medium underline-offset-4 hover:underline"
          >Lihat laporan</RouterLink
        >
      </div>
      <p
        class="mt-4 break-words text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"
      >
        {{ formatRupiah(reports.todaySalesSummary.total).replace(/\s/g, " ") }}
      </p>
      <dl class="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <div class="flex items-baseline gap-2">
          <dt class="text-featured-foreground/80">Transaksi</dt>
          <dd class="font-semibold tabular-nums">
            {{ reports.todaySalesSummary.count }}
          </dd>
        </div>
        <div class="flex items-baseline gap-2">
          <dt class="text-featured-foreground/80">Rata-rata</dt>
          <dd class="font-semibold tabular-nums">
            {{ formatRupiah(average) }}
          </dd>
        </div>
      </dl>
    </article>
    <div
      class="min-w-0 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card text-sm xl:col-span-5"
    >
      <div class="flex min-h-14 items-center justify-between gap-3 px-5 py-3">
        <span class="text-muted-foreground">Kas masuk</span>
        <strong class="tabular-nums text-success">{{
          formatRupiah(reports.todayCashflow.income)
        }}</strong>
      </div>
      <div class="flex min-h-14 items-center justify-between gap-3 px-5 py-3">
        <span class="text-muted-foreground">Kas keluar</span>
        <strong class="tabular-nums text-destructive">{{
          formatRupiah(reports.todayCashflow.expense)
        }}</strong>
      </div>
      <RouterLink
        to="/cashflow"
        class="flex min-h-14 items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-accent"
      >
        <span class="text-muted-foreground">Selisih kas hari ini</span>
        <strong class="tabular-nums">{{
          formatRupiah(reports.todayCashflow.net)
        }}</strong>
        <span class="sr-only">Lihat arus kas</span>
      </RouterLink>
    </div>
  </div>
</template>
