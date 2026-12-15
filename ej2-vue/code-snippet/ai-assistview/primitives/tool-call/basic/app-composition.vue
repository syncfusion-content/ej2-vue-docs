<template>
  <div class="primitive-tool-call">
    <!-- specifies the tag for render the Tool Call primitive -->
    <div ref="call"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ToolCallPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const call = ref(null);
const timers = [];
const later = (ms, action) => { timers.push(window.setTimeout(action, ms)); };
let toolCall = null;

onMounted(() => {
  const input = { database: 'analytics', query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3' };
  const rows = [
    { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
    { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
    { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
  ];

  toolCall = new ToolCallPrimitive({
    toolName: 'database_query',
    serverName: 'mcp-postgres',
    status: 'Pending',
    allowCancel: true,
    approvalResponse: (args) => {
      if (!args.approved) {
        toolCall.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
        return;
      }
      toolCall.setProperties({ approval: { approved: true }, status: 'Responded' });
      later(500, () => toolCall.setProperties({ status: 'Running', startedAt: Date.now(), progressText: 'Querying users' }));
      later(2300, () => toolCall.setProperties({
        status: 'Completed', output: rows, resultSummary: '3 rows', durationMs: 1800, progressText: ''
      }));
    },
    cancel: () => toolCall.setProperties({ status: 'Cancelled' })
  }, call.value);

  // The input streams in, then the backend asks for approval.
  later(600, () => toolCall.setProperties({ input }));
  later(1400, () => toolCall.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: 'This tool will execute a query on the production database.' } }));
});

onBeforeUnmount(() => {
  timers.forEach((id) => window.clearTimeout(id));
  toolCall.destroy();
});
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
