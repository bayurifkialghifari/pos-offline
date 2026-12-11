<script setup lang="ts">
import { Badge } from "@/components/atoms/ui/badge"
import DateRangeFilter from "@/components/molecules/common/DateRangeFilter.vue"
import EmptyState from "@/components/molecules/common/EmptyState.vue"
import ExportDialog from "@/components/molecules/common/ExportDialog.vue"
import AppHeader from "@/components/organisms/layout/AppHeader.vue"
import type { Sale } from "@/db/types"
import { rangeLabel } from "@/lib/dateRange"
import { dayKey, formatDate, formatTime } from "@/lib/datetime"
import { formatRupiah } from "@/lib/money"
import { useSalesStore } from "@/stores/sales"
import { Download, Receipt } from "lucide-vue-next"
import { storeToRefs } from "pinia"
import { computed, onMounted, ref } from "vue"
import { RouterLink } from "vue-router"

const sales = useSalesStore()
const { recent, openBills, summary, range } = storeToRefs(sales)

const label = computed(() => rangeLabel(range.value))

const exportOpen = ref(false)

const PAY_LABEL: Record<string, string> = {
  cash: "Tunai",
  qris: "QRIS",
  transfer: "Transfer",
}

function activityTime(sale: Sale): number {
  if (sale.status === "open") return sale.opened_at ?? sale.created_at
  return sale.sold_at ?? sale.created_at
}

const visibleSales = computed<Sale[]>(() =>
  [...openBills.value, ...recent.value].sort(
    (left, right) => activityTime(right) - activityTime(left),
  ),
)

const groups = computed(() => {
  const map = new Map<string, { key: string; label: string; rows: Sale[] }>()
  for (const sale of visibleSales.value) {
    const time = activityTime(sale)
    const key = dayKey(time)
    const group = map.get(key)
    if (group) {
      group.rows.push(sale)
      continue
    }
    map.set(key, { key, label: formatDate(time), rows: [sale] })
  }
  return Array.from(map.values()).map((group) => ({
    ...group,
    total: group.rows.reduce(
      (sum, sale) => sum + (sale.status === "completed" ? sale.total : 0),
      0,
    ),
  }))
})

onMounted(() => sales.load())
</script>

<template>
  <div>
    <AppHeader title="Transaksi">
      <template #actions>
        <button
          class="flex size-11 items-center justify-center rounded-xl text-foreground hover:bg-accent"
          aria-label="Ekspor transaksi"
          @click="exportOpen = true"
        >
          <Download class="size-5" />
        </button>
      </template>
    </AppHeader>

    <div class="mx-auto max-w-5xl">
      <DateRangeFilter
        :model-value="range"
        @update:model-value="sales.setRange($event)"
      />

      <div class="border-b border-border px-4 py-4 md:px-6">
        <p class="text-xs font-medium text-muted-foreground">
          Penjualan · {{ label }}
        </p>
        <p class="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
          {{ formatRupiah(summary.total) }}
        </p>
        <p class="mt-1 text-sm text-muted-foreground">
          {{ summary.count }} transaksi
        </p>
      </div>

      <template v-if="visibleSales.length">
        <section v-for="g in groups" :key="g.key">
          <div
            class="flex items-center justify-between bg-muted/40 px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span>{{ g.label }}</span>
            <span>{{ formatRupiah(g.total) }}</span>
          </div>
          <div class="divide-y divide-border">
            <RouterLink
              v-for="s in g.rows"
              :key="s.id"
              :to="`/transactions/${s.id}`"
              class="flex min-h-16 items-center gap-3 px-4 py-3 transition-colors hover:bg-accent"
            >
              <span
                aria-hidden="true"
                class="size-2 shrink-0 rounded-full"
                :class="
                  s.status === 'void'
                    ? 'bg-destructive'
                    : s.status === 'open'
                      ? 'bg-warning'
                      : 'bg-success'
                "
              ></span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium">
                  {{
                    s.status === "open"
                      ? (s.open_bill_label ?? "Tanpa label")
                      : s.number
                  }}
                </p>
                <p class="mt-0.5 truncate text-xs text-muted-foreground">
                  <span>{{ formatTime(activityTime(s)) }}</span>
                  <span aria-hidden="true"> · </span>
                  <span v-if="s.status === 'open'"
                    >Ditahan · {{ s.number }}</span
                  >
                  <span v-else>{{
                    PAY_LABEL[s.payment_method] ?? s.payment_method
                  }}</span>
                </p>
              </div>
              <div class="shrink-0 text-right">
                <p class="text-sm font-semibold tabular-nums">
                  {{ formatRupiah(s.total) }}
                </p>
                <Badge
                  v-if="s.status === 'open'"
                  variant="warning"
                  class="mt-0.5"
                  >Open Bill</Badge
                >
                <Badge
                  v-if="s.status === 'void'"
                  variant="secondary"
                  class="mt-0.5"
                  >Batal</Badge
                >
              </div>
            </RouterLink>
          </div>
        </section>
      </template>

      <EmptyState
        v-else
        :icon="Receipt"
        title="Tidak ada transaksi"
        :description="`Tidak ada transaksi pada rentang ${label.toLowerCase()}. Coba ubah filter tanggal.`"
      />
    </div>

    <ExportDialog
      v-model:open="exportOpen"
      title="Export Transaksi"
      filename-base="transaksi"
      :initial-range="range"
      :build-sheets="sales.buildExport"
    />
  </div>
</template>
