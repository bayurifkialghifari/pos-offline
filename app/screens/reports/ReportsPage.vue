<script setup lang="ts">
import DateRangeFilter from "@/components/molecules/common/DateRangeFilter.vue"
import ExportDialog from "@/components/molecules/common/ExportDialog.vue"
import AppHeader from "@/components/organisms/layout/AppHeader.vue"
import TrendChart from "@/components/organisms/reports/TrendChart.vue"
import { rangeLabel } from "@/lib/dateRange"
import { formatRupiah } from "@/lib/money"
import { useCashflowStore } from "@/stores/cashflow"
import { useReportsStore } from "@/stores/reports"
import { useSalesStore } from "@/stores/sales"
import { Download } from "lucide-vue-next"
import { computed, onMounted, ref } from "vue"
const reports = useReportsStore()
const sales = useSalesStore()
const cashflow = useCashflowStore()
const exportOpen = ref(false)
const error = ref("")
const exportConfig = computed(() =>
  reports.source === "sales"
    ? {
        title: "Ekspor transaksi",
        filenameBase: "transaksi",
        buildSheets: sales.buildExport,
      }
    : {
        title: "Ekspor arus kas",
        filenameBase: "cashflow",
        buildSheets: cashflow.buildExport,
      },
)
async function load() {
  try {
    error.value = ""
    await reports.load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Laporan gagal dimuat"
  }
}
onMounted(load)
</script>
<template>
  <div class="pb-8">
    <AppHeader title="Laporan" :subtitle="rangeLabel(reports.range)" back
      ><template #actions
        ><button
          class="flex size-11 items-center justify-center rounded-xl hover:bg-accent"
          aria-label="Ekspor laporan"
          @click="exportOpen = true"
        >
          <Download class="size-5" /></button></template
    ></AppHeader>
    <div class="mx-auto max-w-6xl space-y-5 p-4 md:p-6">
      <p v-if="error" role="alert" class="text-destructive">
        {{ error }} <button class="underline" @click="load">Coba lagi</button>
      </p>
      <DateRangeFilter
        :model-value="reports.range"
        @update:model-value="
          reports.setRange($event).catch((e) => (error = e.message))
        "
      />
      <div class="grid gap-3 md:grid-cols-2">
        <article
          aria-label="Penjualan periode ini"
          class="min-w-0 rounded-3xl bg-featured p-5 text-featured-foreground md:p-6"
        >
          <h2 class="text-sm font-semibold">Penjualan periode ini</h2>
          <p
            class="mt-3 break-words text-3xl font-semibold tracking-tight tabular-nums"
          >
            {{ formatRupiah(reports.salesSummary.total).replace(/\s/g, " ") }}
          </p>
          <dl class="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div class="flex items-baseline gap-2">
              <dt class="text-featured-foreground/80">Transaksi</dt>
              <dd class="font-semibold tabular-nums">
                {{ reports.salesSummary.count }}
              </dd>
            </div>
            <div class="flex items-baseline gap-2">
              <dt class="text-featured-foreground/80">Rata-rata</dt>
              <dd class="font-semibold tabular-nums">
                {{ formatRupiah(reports.salesSummary.average) }}
              </dd>
            </div>
          </dl>
        </article>
        <div
          class="min-w-0 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card text-sm"
        >
          <div
            class="flex min-h-14 items-center justify-between gap-3 px-5 py-3"
          >
            <span class="text-muted-foreground">Pemasukan</span>
            <strong class="tabular-nums text-success">{{
              formatRupiah(reports.cashSummary.income)
            }}</strong>
          </div>
          <div
            class="flex min-h-14 items-center justify-between gap-3 px-5 py-3"
          >
            <span class="text-muted-foreground">Pengeluaran</span>
            <strong class="tabular-nums text-destructive">{{
              formatRupiah(reports.cashSummary.expense)
            }}</strong>
          </div>
          <div
            class="flex min-h-14 items-center justify-between gap-3 px-5 py-3"
          >
            <span class="text-muted-foreground">Arus bersih</span>
            <strong class="tabular-nums">{{
              formatRupiah(reports.cashSummary.net)
            }}</strong>
          </div>
        </div>
      </div>
      <section class="rounded-3xl border border-border bg-card p-4 md:p-6">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-semibold">Pergerakan usaha</h2>
            <p class="mt-1 text-sm text-muted-foreground">
              {{ rangeLabel(reports.range) }} · rentang panjang dikelompokkan
              otomatis
            </p>
          </div>
          <div class="flex gap-1 rounded-xl bg-muted p-1">
            <button
              v-for="tab in [
                { id: 'sales', label: 'Penjualan' },
                { id: 'cashflow', label: 'Arus kas' },
              ] as const"
              :key="tab.id"
              class="min-h-11 rounded-lg px-4 text-sm font-medium"
              :class="
                reports.source === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground'
              "
              @click="reports.setSource(tab.id)"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>
        <p
          v-if="reports.loading"
          role="status"
          class="py-8 text-muted-foreground"
        >
          Memuat laporan…
        </p>
        <TrendChart
          v-if="reports.hasChartData"
          :categories="reports.chart.categories"
          :series="reports.chart.series"
        />
        <p
          v-else
          class="rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground"
        >
          Belum ada aktivitas pada periode ini. Penjualan dan catatan kas akan
          muncul setelah disimpan.
        </p>
      </section>
    </div>
    <ExportDialog
      v-model:open="exportOpen"
      :title="exportConfig.title"
      :filename-base="exportConfig.filenameBase"
      :initial-range="reports.range"
      :build-sheets="exportConfig.buildSheets"
    />
  </div>
</template>
