import Vue from 'vue';
import { AgentSelectorPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const App = {
  mounted: function () {
    // The application owns the selection: the primitive raises change and the app stores the value.
    this.selector = new AgentSelectorPrimitive({
      agents: [
        { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
        { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus', capabilities: ['Web search', 'Files', 'Charts'] },
        { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy', availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
      ],
      value: 'general',
      change: (args) => {
        this.selector.value = args.agent;
      }
    }, this.$refs.host);
  },
  beforeDestroy: function () {
    this.selector.destroy();
  }
};

new Vue(Object.assign({
  el: '#app',
  template: `
  <div class="primitive-agent-selector">
    <section class="demo-section">
      <!-- specifies the host element for the Agent Selector primitive -->
      <div ref="host"></div>
    </section>
  </div>
`
}, App));
