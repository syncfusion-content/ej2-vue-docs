<template>
  <div class="primitive-approval-card">
    <section class="demo-section">
      <!-- specifies the host element for the Approval Card primitive -->
      <div ref="host"></div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ApprovalCardPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const host = ref(null);
const timers = [];
let card = null;

onMounted(() => {
  // The application owns the state: a simulated backend records the decision after a short delay.
  card = new ApprovalCardPrimitive({
    title: 'Send email',
    subtitle: 'Support agent',
    risk: 'Medium',
    approveText: 'Send',
    reason: 'The customer asked for a refund confirmation.',
    affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
    args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.' },
    preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
    editableFields: [
      { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
      { key: 'subject', label: 'Subject', required: true },
      { key: 'body', label: 'Body', type: 'MultilineText' }
    ],
    resolvedText: { Approved: 'Sent' },
    decision: (args) => {
      timers.push(window.setTimeout(() => {
        card.setProperties({
          state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
          resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
        });
      }, 900));
    }
  }, host.value);
});

onBeforeUnmount(() => {
  timers.forEach((id) => window.clearTimeout(id));
  card.destroy();
});
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
