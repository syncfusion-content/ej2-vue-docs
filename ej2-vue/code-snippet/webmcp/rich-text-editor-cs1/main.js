import { createApp } from 'vue';
import { WebMcp, RichTextEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(RichTextEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
