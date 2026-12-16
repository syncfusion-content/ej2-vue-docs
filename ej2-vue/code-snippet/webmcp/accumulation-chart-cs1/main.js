import { createApp } from 'vue';
import { WebMcp, AccumulationChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(AccumulationChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
