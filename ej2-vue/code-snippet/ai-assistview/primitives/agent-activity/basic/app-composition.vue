<template>
  <div class="primitive-agent-activity">
    <section class="demo-section">
      <!-- specifies the host element for the Agent Activity primitive -->
      <div ref="host"></div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { AgentActivityPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const host = ref(null);
const STEP_LABELS = ['Search', 'Check order history', 'Draft the reply'];
let activity = null;
let timer = 0;
let index = 0;

// The application owns the status and the steps; the primitive raises the control events.
const stepsFor = (active) =>
  STEP_LABELS.map((label, i) => ({
    label: label,
    status: i < active ? 'Completed' : i === active ? 'Active' : 'Pending'
  }));

const advance = () => {
  activity.setProperties({ steps: stepsFor(index) });
  timer = window.setTimeout(() => {
    index++;
    if (index < STEP_LABELS.length) {
      advance();
    } else {
      activity.setProperties({ status: 'Completed', steps: stepsFor(index) });
    }
  }, 1500);
};

const start = () => {
  window.clearTimeout(timer);
  index = 0;
  activity.setProperties({ status: 'Queued', steps: stepsFor(0), startedAt: null });
  timer = window.setTimeout(() => {
    activity.setProperties({ status: 'Running', startedAt: Date.now() });
    advance();
  }, 1500);
};

onMounted(() => {
  activity = new AgentActivityPrimitive({
    agentName: 'Support agent',
    runId: 'run-1',
    queuePosition: 2,
    queueLength: 3,
    allowPause: true,
    allowStop: true,
    allowRetry: true,
    showSteps: true,
    steps: stepsFor(0),
    pause: () => {
      window.clearTimeout(timer);
      activity.setProperties({ status: 'Paused' });
    },
    resume: () => {
      activity.setProperties({ status: 'Running' });
      advance();
    },
    stop: () => {
      window.clearTimeout(timer);
      activity.setProperties({ status: 'Cancelled' });
    },
    retry: () => start()
  }, host.value);

  start();
});

onBeforeUnmount(() => {
  window.clearTimeout(timer);
  activity.destroy();
});
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
