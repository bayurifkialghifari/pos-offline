<script setup lang="ts">
import { Button } from "@/components/atoms/ui/button"
import BottomSheet from "@/components/molecules/common/BottomSheet.vue"

withDefaults(
  defineProps<{
    open: boolean
    title: string
    description?: string
    confirmLabel?: string
    cancelLabel?: string
    destructive?: boolean
  }>(),
  {
    description: "",
    confirmLabel: "Hapus",
    cancelLabel: "Batal",
    destructive: true,
  },
)

const emit = defineEmits<{
  "update:open": [value: boolean]
  confirm: []
}>()

function confirm() {
  emit("confirm")
  emit("update:open", false)
}
</script>

<template>
  <BottomSheet
    :open="open"
    :title="title"
    @update:open="emit('update:open', $event)"
  >
    <div class="space-y-5 px-5 pb-6 pt-1">
      <p
        v-if="description"
        class="text-sm leading-relaxed text-muted-foreground"
      >
        {{ description }}
      </p>
      <div class="flex gap-3">
        <Button
          variant="outline"
          class="min-h-11 flex-1"
          @click="emit('update:open', false)"
        >
          {{ cancelLabel }}
        </Button>
        <Button
          :variant="destructive ? 'destructive' : 'default'"
          class="min-h-11 flex-1"
          @click="confirm"
        >
          {{ confirmLabel }}
        </Button>
      </div>
    </div>
  </BottomSheet>
</template>
