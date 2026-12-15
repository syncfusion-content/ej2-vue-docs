<template>
  <div class="primitive-agent-selector">
    <section class="demo-section">
      <!-- specifies the host element for the Agent Selector primitive -->
      <div ref="host"></div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { AgentSelectorPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const host = ref(null);
let selector = null;

onMounted(() => {
  // The application owns the selection: the primitive raises change and the app stores the value.
  selector = new AgentSelectorPrimitive({
    agents: [
      { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
      { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus', capabilities: ['Web search', 'Files', 'Charts'] },
      { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy', availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
    ],
    value: 'general',
    change: (args) => {
      selector.value = args.agent;
    }
  }, host.value);
});

onBeforeUnmount(() => {
  selector.destroy();
});
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
