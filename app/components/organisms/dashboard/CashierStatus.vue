<script setup lang="ts">
import { formatRupiah } from "@/lib/money"
import { useCashierStore } from "@/stores/cashier"
import { RouterLink } from "vue-router"
const cashier = useCashierStore()
</script>
<template>
  <section
    aria-labelledby="cashier-status-heading"
    class="flex min-w-0 flex-col rounded-3xl border border-border bg-card p-5"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 id="cashier-status-heading" class="font-semibold">Sesi kasir</h3>
      <span
        class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
        :class="
          cashier.current
            ? 'bg-success/10 text-success'
            : 'bg-muted text-muted-foreground'
        "
      >
        <span
          aria-hidden="true"
          class="size-2 rounded-full"
          :class="cashier.current ? 'bg-success' : 'bg-muted-foreground'"
        ></span>
        {{ cashier.current ? "Sedang buka" : "Belum dibuka" }}
      </span>
    </div>
    <p class="mt-3 mb-4 text-sm leading-relaxed text-muted-foreground">
      {{
        cashier.current
          ? "Modal awal " + formatRupiah(cashier.current.opening_cash)
          : "Catat modal awal dan cocokkan kas laci saat menutup sesi."
      }}
    </p>
    <RouterLink
      to="/cashier"
      class="mt-auto flex min-h-11 items-center justify-center rounded-xl bg-secondary px-4 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
      >{{ cashier.current ? "Kelola sesi" : "Buka sesi kasir" }}</RouterLink
    >
  </section>
</template>
