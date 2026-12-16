import { createApp } from 'vue';
import { WebMcp, DiagramWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(DiagramWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
