import { createApp } from 'vue';
import { WebMcp, ImageEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(ImageEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
