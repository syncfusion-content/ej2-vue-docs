<template>
  <div class="primitive-citation-viewer">
    <section class="demo-section">
      <!-- specifies the answer element that contains the citation markers -->
      <div ref="answer" class="demo-answer"></div>
    </section>
  </div>
</template>

<script>
import { CitationViewerPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
  mounted: function () {
    const sources = [
      {
        id: 'handbook', index: 1, title: 'Employee handbook', siteName: 'Contoso HR',
        url: 'https://docs.contoso.com/hr/handbook.pdf', page: 14, section: 'Returns',
        quote: 'Store credit is issued for opened items.', score: 0.92, publishedAt: '2026-03-01'
      },
      {
        id: 'faq', index: 2, title: 'Returns policy FAQ', siteName: 'Contoso Support',
        url: 'https://support.contoso.com/returns-faq', section: 'Section 3 · Refunds',
        quote: 'Opened items are refunded as store credit.', score: 0.81
      },
      {
        id: 'receipt', index: 3, title: 'Receipt guide', siteName: 'Contoso Finance',
        url: 'https://finance.contoso.com/receipts', page: 2, section: 'Proof of purchase',
        quote: 'Keep the receipt for 30 days.'
      }
    ];

    // The answer text contains [n] markers; attach turns them into citation chips linked to the sources.
    const answer = this.$refs.answer;
    answer.innerHTML = 'Returns are accepted within 30 days of purchase. Opened items receive store credit [1][2]. ' +
      'Keep the receipt, note the restocking fee and ship the item back [3] within the window.';
    this.attachment = CitationViewerPrimitive.attach(answer, sources, { showMetadata: false });
  },
  beforeDestroy: function () {
    this.attachment.destroy();
    this.$refs.answer.textContent = '';
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
