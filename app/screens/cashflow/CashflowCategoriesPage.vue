<script setup lang="ts">
import { Button } from "@/components/atoms/ui/button"
import { Input } from "@/components/atoms/ui/input"
import ConfirmSheet from "@/components/molecules/common/ConfirmSheet.vue"
import AppHeader from "@/components/organisms/layout/AppHeader.vue"
import type { CashflowCategory } from "@/db/types"
import { cn } from "@/lib/utils"
import { useCashflowStore } from "@/stores/cashflow"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Lock,
  Pencil,
  Plus,
  Trash2,
} from "lucide-vue-next"
import { storeToRefs } from "pinia"
import { computed, onMounted, ref } from "vue"

const cashflow = useCashflowStore()
const { categories } = storeToRefs(cashflow)

const newName = ref("")
const newType = ref<"income" | "expense">("expense")
const editingId = ref<string | null>(null)
const editName = ref("")
const removeTarget = ref<CashflowCategory | null>(null)
const removeDescription = computed(() =>
  removeTarget.value
    ? `"${removeTarget.value.name}" akan dihapus dari daftar. Catatan kas lama tetap tersimpan.`
    : "",
)

const income = computed(() =>
  categories.value.filter((c) => c.type === "income"),
)
const expense = computed(() =>
  categories.value.filter((c) => c.type === "expense"),
)

onMounted(() => cashflow.load())

async function add() {
  const name = newName.value.trim()
  if (!name) return
  await cashflow.createCategory(name, newType.value)
  newName.value = ""
}

function startEdit(id: string, name: string) {
  editingId.value = id
  editName.value = name
}

async function saveEdit() {
  if (editingId.value && editName.value.trim()) {
    await cashflow.renameCategory(editingId.value, editName.value.trim())
  }
  editingId.value = null
}

async function remove() {
  const target = removeTarget.value
  if (!target || target.is_system) return
  await cashflow.removeCategory(target.id)
  removeTarget.value = null
}
</script>

<template>
  <div>
    <AppHeader title="Kategori arus kas" back />

    <div class="space-y-3 border-b border-border p-4">
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-xl border p-2.5 text-sm font-medium transition"
          :class="
            cn(
              newType === 'income'
                ? 'border-success bg-success/5 text-success'
                : 'border-border text-muted-foreground',
            )
          "
          @click="newType = 'income'"
        >
          <ArrowDownLeft class="size-4" /> Pemasukan
        </button>
        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-xl border p-2.5 text-sm font-medium transition"
          :class="
            cn(
              newType === 'expense'
                ? 'border-destructive bg-destructive/5 text-destructive'
                : 'border-border text-muted-foreground',
            )
          "
          @click="newType = 'expense'"
        >
          <ArrowUpRight class="size-4" /> Pengeluaran
        </button>
      </div>
      <div class="flex gap-2">
        <Input
          v-model="newName"
          placeholder="Nama kategori baru"
          @keyup.enter="add"
        />
        <Button class="shrink-0 gap-1" :disabled="!newName.trim()" @click="add">
          <Plus class="size-4" /> Tambah
        </Button>
      </div>
    </div>

    <template
      v-for="section in [
        { key: 'income', label: 'Pemasukan', rows: income },
        { key: 'expense', label: 'Pengeluaran', rows: expense },
      ]"
      :key="section.key"
    >
      <p
        class="bg-muted/40 px-4 py-1.5 text-xs font-medium text-muted-foreground"
      >
        {{ section.label }}
      </p>
      <div class="divide-y divide-border">
        <div
          v-for="c in section.rows"
          :key="c.id"
          class="flex min-h-14 items-center gap-3 px-4 py-2"
        >
          <template v-if="editingId === c.id">
            <Input v-model="editName" class="flex-1" @keyup.enter="saveEdit" />
            <Button
              size="icon"
              variant="ghost"
              aria-label="Simpan nama kategori"
              @click="saveEdit"
            >
              <Check aria-hidden="true" class="size-5 text-foreground" />
            </Button>
          </template>
          <template v-else>
            <span class="flex-1 text-sm font-medium">{{ c.name }}</span>
            <Lock
              v-if="c.is_system"
              aria-hidden="true"
              class="size-4 text-muted-foreground"
            />
            <span v-if="c.is_system" class="sr-only">Kategori bawaan</span>
            <template v-else>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Ubah nama kategori"
                @click="startEdit(c.id, c.name)"
              >
                <Pencil
                  aria-hidden="true"
                  class="size-4 text-muted-foreground"
                />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Hapus kategori"
                @click="removeTarget = c"
              >
                <Trash2 aria-hidden="true" class="size-4 text-destructive" />
              </Button>
            </template>
          </template>
        </div>
      </div>
    </template>

    <ConfirmSheet
      :open="removeTarget !== null"
      title="Hapus kategori?"
      :description="removeDescription"
      confirm-label="Hapus kategori"
      @update:open="!$event && (removeTarget = null)"
      @confirm="remove"
    />
  </div>
</template>
