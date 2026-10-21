<script setup>
import { onMounted, ref } from "vue";

const props = defineProps({
  label: {
    type: String,
    default: "Scratch のブロック",
  },
  scale: {
    type: Number,
    default: 0.8,
  },
});

const source = ref(null);

onMounted(async () => {
  const [{ default: scratchblocks }, { default: ja }] = await Promise.all([
    import("scratchblocks"),
    import("scratchblocks/locales/ja.json"),
  ]);
  const sourceElement = source.value.querySelector("pre");

  if (!sourceElement) return;

  const targetId = `scratchblocks-${crypto.randomUUID()}`;

  scratchblocks.loadLanguages({ ja });
  sourceElement.id = targetId;
  scratchblocks.renderMatching(`#${targetId}`, {
    style: "scratch3",
    languages: ["ja", "en"],
    scale: props.scale,
  });
});
</script>

<template>
  <figure class="scratch-blocks">
    <figcaption>{{ label }}</figcaption>
    <div ref="source" class="scratchblocks-source"><slot /></div>
  </figure>
</template>

<style scoped>
.scratch-blocks {
  margin: 0;
}

figcaption {
  margin-bottom: 0.4rem;
  color: #4a5568;
  font-size: 0.78rem;
  font-weight: 700;
}

.scratchblocks-source {
  margin: 0;
}

.scratchblocks-source :deep(pre) {
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  margin: 0;
  padding: 0.35rem;
}

.scratch-blocks :deep(.scratchblocks svg) {
  display: block;
  height: auto;
  max-height: 13rem;
  max-width: 100%;
}
</style>
