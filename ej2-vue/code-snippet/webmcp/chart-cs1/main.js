import { createApp } from 'vue';
import { WebMcp, ChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(ChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
