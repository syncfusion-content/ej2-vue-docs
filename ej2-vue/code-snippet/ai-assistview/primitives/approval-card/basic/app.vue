<template>
  <div class="primitive-approval-card">
    <section class="demo-section">
      <!-- specifies the host element for the Approval Card primitive -->
      <div ref="host"></div>
    </section>
  </div>
</template>

<script>
import { ApprovalCardPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
  mounted: function () {
    this.timers = [];

    // The application owns the state: a simulated backend records the decision after a short delay.
    this.card = new ApprovalCardPrimitive({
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
        this.timers.push(window.setTimeout(() => {
          this.card.setProperties({
            state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
            resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
          });
        }, 900));
      }
    }, this.$refs.host);
  },
  beforeDestroy: function () {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.card.destroy();
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
