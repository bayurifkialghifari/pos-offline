<script setup lang="ts">
import { Badge } from "@/components/atoms/ui/badge"
import { Button } from "@/components/atoms/ui/button"
import BottomSheet from "@/components/molecules/common/BottomSheet.vue"
import type { Sale } from "@/db/types"
import { formatDateTime } from "@/lib/datetime"
import { formatRupiah } from "@/lib/money"
import { Clock3, Play, ReceiptText, Trash2 } from "lucide-vue-next"

const props = withDefaults(
  defineProps<{
    readonly open: boolean
    readonly bills: readonly Sale[]
    readonly deviceId: string
    readonly cartHasLines: boolean
    readonly cartIsOpenBill?: boolean
    readonly busyBillId?: string | null
  }>(),
  {
    cartIsOpenBill: false,
    busyBillId: null,
  },
)

const emit = defineEmits<{
  "update:open": [value: boolean]
  hold: []
  resume: [bill: Sale]
  discard: [bill: Sale]
}>()

function openedAt(bill: Sale): number {
  return bill.opened_at ?? bill.created_at
}

function resume(bill: Sale) {
  if (props.cartHasLines || props.busyBillId !== null) return
  emit("resume", bill)
}

function discard(bill: Sale) {
  if (props.busyBillId !== null) return
  emit("discard", bill)
}
</script>

<template>
  <BottomSheet
    :open="open"
    title="Open Bills"
    @update:open="emit('update:open', $event)"
  >
    <div class="space-y-4 p-5">
      <div
        v-if="cartHasLines"
        class="space-y-3 rounded-2xl border border-warning/30 bg-warning/10 p-4"
      >
        <div class="space-y-1">
          <p class="text-sm font-semibold">
            {{
              cartIsOpenBill
                ? "Perubahan Open Bill belum disimpan"
                : "Keranjang aktif belum disimpan"
            }}
          </p>
          <p class="text-xs leading-relaxed text-muted-foreground">
            {{
              cartIsOpenBill
                ? "Simpan perubahan dulu sebelum melanjutkan Open Bill lain."
                : "Tahan pesanan ini sebagai Open Bill agar bisa dilanjutkan nanti. Kosongkan atau tahan dulu sebelum melanjutkan Open Bill lain."
            }}
          </p>
        </div>
        <Button variant="outline" class="w-full" @click="emit('hold')">
          {{ cartIsOpenBill ? "Simpan Perubahan" : "Tahan Pesanan" }}
        </Button>
      </div>

      <div
        v-if="bills.length"
        class="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card"
      >
        <article v-for="bill in bills" :key="bill.id" class="space-y-3 p-4">
          <div class="flex items-start gap-3">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning"
            >
              <ReceiptText class="size-5" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <p class="truncate text-sm font-semibold">
                  {{ bill.open_bill_label ?? "Tanpa label" }}
                </p>
                <Badge variant="warning">Open Bill</Badge>
              </div>
              <p class="mt-1 text-xs text-muted-foreground">
                {{ bill.number }}
              </p>
              <p
                class="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <Clock3 class="size-3.5" />
                Ditahan {{ formatDateTime(openedAt(bill)) }}
              </p>
            </div>
            <p class="shrink-0 text-sm font-semibold tabular-nums">
              {{ formatRupiah(bill.total) }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              class="gap-1.5"
              :disabled="cartHasLines || busyBillId !== null"
              @click="resume(bill)"
            >
              <Play class="size-4" /> Lanjutkan
            </Button>
            <Button
              variant="destructive"
              class="gap-1.5"
              :disabled="busyBillId !== null"
              @click="discard(bill)"
            >
              <Trash2 class="size-4" /> Buang
            </Button>
          </div>
        </article>
      </div>

      <div v-else class="flex flex-col items-center gap-2 py-10 text-center">
        <div
          class="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground"
        >
          <ReceiptText class="size-5" />
        </div>
        <p class="text-sm font-semibold">Belum ada Open Bill</p>
        <p class="max-w-64 text-xs leading-relaxed text-muted-foreground">
          {{
            cartHasLines
              ? "Setelah ditahan, pesanan aktif akan muncul di sini."
              : "Tahan pesanan dari keranjang untuk melanjutkannya nanti."
          }}
        </p>
      </div>
    </div>
  </BottomSheet>
</template>
