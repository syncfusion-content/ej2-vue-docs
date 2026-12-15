<template>
  <div class="primitive-agent-activity">
    <section class="demo-section">
      <!-- specifies the host element for the Agent Activity primitive -->
      <div ref="host"></div>
    </section>
  </div>
</template>

<script>
import { AgentActivityPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const STEP_LABELS = ['Search', 'Check order history', 'Draft the reply'];

export default {
  mounted: function () {
    let index = 0;

    // The application owns the status and the steps; the primitive raises the control events.
    const stepsFor = (active) =>
      STEP_LABELS.map((label, i) => ({
        label: label,
        status: i < active ? 'Completed' : i === active ? 'Active' : 'Pending'
      }));

    const advance = () => {
      this.activity.setProperties({ steps: stepsFor(index) });
      this.timer = window.setTimeout(() => {
        index++;
        if (index < STEP_LABELS.length) {
          advance();
        } else {
          this.activity.setProperties({ status: 'Completed', steps: stepsFor(index) });
        }
      }, 1500);
    };

    const start = () => {
      window.clearTimeout(this.timer);
      index = 0;
      this.activity.setProperties({ status: 'Queued', steps: stepsFor(0), startedAt: null });
      this.timer = window.setTimeout(() => {
        this.activity.setProperties({ status: 'Running', startedAt: Date.now() });
        advance();
      }, 1500);
    };

    this.activity = new AgentActivityPrimitive({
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
        window.clearTimeout(this.timer);
        this.activity.setProperties({ status: 'Paused' });
      },
      resume: () => {
        this.activity.setProperties({ status: 'Running' });
        advance();
      },
      stop: () => {
        window.clearTimeout(this.timer);
        this.activity.setProperties({ status: 'Cancelled' });
      },
      retry: () => start()
    }, this.$refs.host);

    start();
  },
  beforeDestroy: function () {
    window.clearTimeout(this.timer);
    this.activity.destroy();
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
