<template>
  <div class="primitive-model-selector">
    <section class="demo-section">
      <h4>Model selector in a composer</h4>
      <div class="demo-composer">
        <textarea ref="prompt" rows="3" placeholder="Ask anything" aria-label="Message"></textarea>
        <div class="demo-composer-footer">
          <!-- specifies the tag for render the Model Selector primitive in a chat composer -->
          <div ref="selector"></div>
          <button type="button" class="e-btn" @click="onSend">Send</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ModelSelectorPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const prompt = ref(null);
const selector = ref(null);
let picker = null;

onMounted(() => {
  picker = new ModelSelectorPrimitive({
    models: [
      { id: 'claude-opus', name: 'Claude Opus', provider: 'anthropic', info: 'Most capable for complex work',
        thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
      { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'anthropic', info: 'Balanced quality and speed',
        thinkingLevels: ['Low', 'High'] },
      { id: 'claude-haiku', name: 'Claude Haiku', provider: 'anthropic', info: 'Fastest for everyday tasks' }
    ],
    providers: [{ id: 'anthropic', name: 'Anthropic' }],
    value: 'claude-sonnet',
    thinking: 'High'
  });
  picker.appendTo(selector.value);
});

onBeforeUnmount(() => {
  picker.destroy();
});

const onSend = () => {
  prompt.value.value = '';
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
