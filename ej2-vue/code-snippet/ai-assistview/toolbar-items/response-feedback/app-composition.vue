<template>
  <div id='container' style="height: 420px; width: 650px; margin: 0 auto;">
    <ejs-aiassistview
      id='aiAssistView'
      ref='aiassist'
      :enableFeedback='true'
      promptPlaceholder='Type a message...'
      :promptRequest='onPromptRequest'
      :responseFeedback='onResponseFeedback'>
    </ejs-aiassistview>
    <p class="feedback-status">{{ lastRating }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { AIAssistViewComponent as EjsAiassistview } from '@syncfusion/ej2-vue-interactive-chat';

const aiassist = ref(null);
const lastRating = ref('No rating yet.');

const onPromptRequest = (args) => {
  setTimeout(() => {
    const defaultResponse = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
    aiassist.value.addPromptResponse(defaultResponse);
  }, 1000);
};

const onResponseFeedback = (args) => {
  const feedback = args.payload;
  if (feedback.value === 'positive') {
    lastRating.value = 'Rated helpful.';
  } else if (feedback.value === 'negative') {
    lastRating.value = 'Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment;
  } else {
    lastRating.value = 'Rating cleared.';
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
