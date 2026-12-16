import { createApp } from 'vue';
import { WebMcp, PdfViewerWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(PdfViewerWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
