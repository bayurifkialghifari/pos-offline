<script setup lang="ts">
import { DatabaseBackup } from "lucide-vue-next"
import { RouterLink } from "vue-router"
</script>
<template>
  <section aria-labelledby="backup-heading" class="space-y-3">
    <h2 id="backup-heading" class="text-base font-semibold">Cadangkan data</h2>
    <RouterLink
      to="/settings/backup"
      class="flex min-h-16 items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-accent md:p-5"
    >
      <DatabaseBackup
        aria-hidden="true"
        class="size-5 shrink-0 text-muted-foreground"
      />
      <span class="min-w-0 flex-1">
        <span class="block text-sm font-medium"
          >Siap dibawa ke perangkat baru</span
        >
        <span class="mt-1 block text-sm leading-relaxed text-muted-foreground"
          >Produk, satuan, foto, transaksi, dan arus kas dalam satu file.</span
        >
      </span>
      <span class="shrink-0 text-sm font-medium">Buka</span>
    </RouterLink>
  </section>
</template>
