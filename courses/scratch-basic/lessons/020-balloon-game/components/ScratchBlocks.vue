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
  const targetId = `scratchblocks-${crypto.randomUUID()}`;

  scratchblocks.loadLanguages({ ja });
  source.value.id = targetId;
  scratchblocks.renderMatching(`#${targetId}`, {
    style: "scratch3",
    languages: ["ja"],
    scale: props.scale,
  });
});
</script>

<template>
  <figure class="scratch-blocks">
    <figcaption>{{ label }}</figcaption>
    <pre ref="source" class="scratchblocks-source"><slot /></pre>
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
  white-space: pre-wrap;
}

.scratch-blocks :deep(.scratchblocks svg) {
  display: block;
  height: auto;
  max-height: 13rem;
  max-width: 100%;
}
</style>
