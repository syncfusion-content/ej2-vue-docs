import Vue from 'vue';
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container' style="height: 420px; width: 650px; margin: 0 auto;">
    <ejs-aiassistview id='aiAssistView' ref='aiassist' :enableFeedback='true' promptPlaceholder='Type a message...' :promptRequest='onPromptRequest' :responseFeedback='onResponseFeedback'></ejs-aiassistview>
    <p class="feedback-status">{{ lastRating }}</p>
  </div>
`,

  data: function () {
    return {
      lastRating: 'No rating yet.'
    };
  },
  methods: {
    onPromptRequest: function (args) {
      setTimeout(() => {
        let defaultAiassist = this.$refs.aiassist.ej2Instances;
        let defaultResponse = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
        defaultAiassist.addPromptResponse(defaultResponse);
      }, 1000);
    },
    onResponseFeedback: function (args) {
      const feedback = args.payload;
      if (feedback.value === 'positive') {
        this.lastRating = 'Rated helpful.';
      } else if (feedback.value === 'negative') {
        this.lastRating = 'Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment;
      } else {
        this.lastRating = 'Rating cleared.';
      }
    }
  }

});
