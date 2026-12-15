<template>
  <div class="primitive-tool-call">
    <!-- specifies the tag for render the Tool Call primitive -->
    <div ref="call"></div>
  </div>
</template>

<script>
import { ToolCallPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
  mounted: function () {
    const input = { database: 'analytics', query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3' };
    const rows = [
      { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
      { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
      { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
    ];
    this.timers = [];
    const later = (ms, action) => { this.timers.push(window.setTimeout(action, ms)); };

    this.call = new ToolCallPrimitive({
      toolName: 'database_query',
      serverName: 'mcp-postgres',
      status: 'Pending',
      allowCancel: true,
      approvalResponse: (args) => {
        if (!args.approved) {
          this.call.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
          return;
        }
        this.call.setProperties({ approval: { approved: true }, status: 'Responded' });
        later(500, () => this.call.setProperties({ status: 'Running', startedAt: Date.now(), progressText: 'Querying users' }));
        later(2300, () => this.call.setProperties({
          status: 'Completed', output: rows, resultSummary: '3 rows', durationMs: 1800, progressText: ''
        }));
      },
      cancel: () => this.call.setProperties({ status: 'Cancelled' })
    }, this.$refs.call);

    // The input streams in, then the backend asks for approval.
    later(600, () => this.call.setProperties({ input }));
    later(1400, () => this.call.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: 'This tool will execute a query on the production database.' } }));
  },
  beforeDestroy: function () {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.call.destroy();
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
