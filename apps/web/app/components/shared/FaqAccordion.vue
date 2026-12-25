<script setup lang="ts">
const props = defineProps<{ items: readonly { question: string; answer: string }[]; compact?: boolean }>()
const id = useId()
const expanded = ref<number | null>(props.compact ? null : 0)
</script>
<template>
  <div class="min-w-0">
    <div class="divide-y divide-white/[.085] border-y border-white/[.085]">
      <div v-for="(item, i) in items" :key="i">
        <h3>
          <button
            type="button"
            class="group flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium tracking-tight text-[#c3c3ca] hover:text-white focus-visible:outline-2 focus-visible:outline-brand aria-expanded:text-white motion-safe:transition-colors wide:text-[17px]"
            :class="compact ? 'py-4' : 'py-5 wide:py-[22px]'"
            :aria-expanded="expanded === i"
            :aria-controls="id + '-' + i"
            @click="expanded = expanded === i ? null : i"
          >
            {{ item.question }}
            <span
              class="grid size-8 shrink-0 place-items-center rounded-full border border-white/7 bg-white/[.025] text-muted group-hover:bg-white/8 group-hover:text-white group-aria-expanded:border-brand/25 group-aria-expanded:bg-brand/8 group-aria-expanded:text-[#ff8047] motion-safe:transition-colors"
              aria-hidden="true"
            >
              <Icon :name="expanded === i ? 'solar:minus-bold' : 'solar:add-bold'" size="16" />
            </span>
          </button>
        </h3>
        <div
          :id="id + '-' + i"
          :aria-hidden="expanded !== i"
          class="grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300"
          :class="expanded === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
        >
          <div class="overflow-hidden">
            <p class="pb-7 text-[15px] leading-[1.75] text-muted wide:pr-12">{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
