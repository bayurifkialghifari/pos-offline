<script setup lang="ts">
import { Button } from "@/components/atoms/ui/button"
import DateRangeFilter from "@/components/molecules/common/DateRangeFilter.vue"
import EmptyState from "@/components/molecules/common/EmptyState.vue"
import ExportDialog from "@/components/molecules/common/ExportDialog.vue"
import AppHeader from "@/components/organisms/layout/AppHeader.vue"
import type { CashflowEntry } from "@/db/types"
import { rangeLabel } from "@/lib/dateRange"
import { dayKey, formatDate, formatTime } from "@/lib/datetime"
import { formatRupiah } from "@/lib/money"
import { useCashflowStore } from "@/stores/cashflow"
import { Download, Lock, Plus, Tag, Wallet } from "lucide-vue-next"
import { storeToRefs } from "pinia"
import { computed, onMounted, ref } from "vue"
import { RouterLink, useRouter } from "vue-router"

const router = useRouter()
const cashflow = useCashflowStore()
const { entries, summary, byCategory, range } = storeToRefs(cashflow)

const label = computed(() => rangeLabel(range.value))

const exportOpen = ref(false)

const groups = computed(() => {
  const map = new Map<string, CashflowEntry[]>()
  for (const e of entries.value) {
    const k = dayKey(e.occurred_at)
    if (!map.has(k)) map.set(k, [])
    map.get(k)!.push(e)
  }
  return Array.from(map.entries()).map(([key, rows]) => ({
    key,
    label: formatDate(rows[0]?.occurred_at ?? Date.now()),
    rows,
    net: rows.reduce(
      (s, r) => s + (r.direction === "debit" ? r.amount : -r.amount),
      0,
    ),
  }))
})

onMounted(() => cashflow.load())

function openEntry(e: CashflowEntry) {
  if (e.source !== "manual") return
  router.push(`/cashflow/${e.id}/edit`)
}
</script>

<template>
  <div>
    <AppHeader title="Arus kas">
      <template #actions>
        <button
          class="flex size-11 items-center justify-center rounded-xl text-foreground hover:bg-accent"
          aria-label="Ekspor arus kas"
          @click="exportOpen = true"
        >
          <Download class="size-5" />
        </button>
        <RouterLink to="/cashflow/categories">
          <Button
            variant="outline"
            size="sm"
            class="gap-1.5"
            title="Kelola kategori"
          >
            <Tag class="size-4" />
            <span>Kategori</span>
          </Button>
        </RouterLink>
      </template>
    </AppHeader>

    <div class="mx-auto max-w-5xl">
      <DateRangeFilter
        :model-value="range"
        @update:model-value="cashflow.setRange($event)"
      />

      <div class="border-b border-border px-4 py-4 md:px-6">
        <p class="text-xs font-medium text-muted-foreground">
          Saldo · {{ label }}
        </p>
        <p class="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
          {{ formatRupiah(summary.net) }}
        </p>
        <dl class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <div class="flex items-baseline gap-2">
            <dt class="text-muted-foreground">Masuk</dt>
            <dd class="font-semibold tabular-nums text-success">
              {{ formatRupiah(summary.income) }}
            </dd>
          </div>
          <div class="flex items-baseline gap-2">
            <dt class="text-muted-foreground">Keluar</dt>
            <dd class="font-semibold tabular-nums text-destructive">
              {{ formatRupiah(summary.expense) }}
            </dd>
          </div>
        </dl>
      </div>

      <section v-if="byCategory.length" class="border-b border-border p-4">
        <p class="mb-2 px-1 text-sm font-medium text-muted-foreground">
          Per kategori · {{ label }}
        </p>
        <div class="space-y-1.5">
          <div
            v-for="row in byCategory"
            :key="row.category?.id ?? 'none'"
            class="flex items-center gap-2 text-sm"
          >
            <span
              class="size-2 shrink-0 rounded-full"
              :class="
                row.category?.type === 'income'
                  ? 'bg-success'
                  : 'bg-destructive'
              "
            />
            <span class="flex-1 truncate">{{
              row.category?.name ?? "Tanpa kategori"
            }}</span>
            <span
              class="font-medium"
              :class="
                row.category?.type === 'income'
                  ? 'text-success'
                  : 'text-destructive'
              "
            >
              {{ formatRupiah(row.total) }}
            </span>
          </div>
        </div>
      </section>

      <template v-if="entries.length">
        <section v-for="g in groups" :key="g.key">
          <div
            class="flex items-center justify-between bg-muted/40 px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span>{{ g.label }}</span>
            <span :class="g.net >= 0 ? 'text-success' : 'text-destructive'">
              {{ g.net >= 0 ? "+" : "" }}{{ formatRupiah(g.net) }}
            </span>
          </div>
          <div class="divide-y divide-border">
            <component
              :is="e.source === 'manual' ? 'button' : 'div'"
              v-for="e in g.rows"
              :key="e.id"
              :type="e.source === 'manual' ? 'button' : undefined"
              class="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left"
              :class="
                e.source === 'manual' ? 'transition-colors hover:bg-accent' : ''
              "
              @click="e.source === 'manual' && openEntry(e)"
            >
              <span
                aria-hidden="true"
                class="size-2 shrink-0 rounded-full"
                :class="
                  e.direction === 'debit' ? 'bg-success' : 'bg-destructive'
                "
              ></span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium">
                  {{ cashflow.categoryName(e.category_id) }}
                </p>
                <div
                  class="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                  <span>{{ formatTime(e.occurred_at) }}</span>
                  <template v-if="e.note"
                    ><span aria-hidden="true">·</span
                    ><span class="truncate">{{ e.note }}</span></template
                  >
                  <template v-if="e.source !== 'manual'">
                    <Lock aria-hidden="true" class="size-3 shrink-0" />
                    <span class="sr-only">Otomatis dari transaksi</span>
                  </template>
                </div>
              </div>
              <span
                class="shrink-0 text-sm font-semibold tabular-nums"
                :class="
                  e.direction === 'debit' ? 'text-success' : 'text-destructive'
                "
              >
                {{ e.direction === "debit" ? "+" : "−"
                }}{{ formatRupiah(e.amount) }}
              </span>
            </component>
          </div>
        </section>
      </template>

      <EmptyState
        v-else
        :icon="Wallet"
        title="Belum ada catatan kas"
        description="Penjualan otomatis tercatat di sini. Tambah pemasukan/pengeluaran manual dengan tombol +."
      />
    </div>

    <button
      type="button"
      aria-label="Tambah catatan kas"
      class="fixed bottom-20 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition active:scale-95 md:bottom-6"
      @click="router.push('/cashflow/new')"
    >
      <Plus class="size-6" />
    </button>

    <ExportDialog
      v-model:open="exportOpen"
      title="Export Cashflow"
      filename-base="cashflow"
      :initial-range="range"
      :build-sheets="cashflow.buildExport"
    />
  </div>
</template>
