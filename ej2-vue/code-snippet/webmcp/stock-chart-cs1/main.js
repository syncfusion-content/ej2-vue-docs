import { createApp } from 'vue';
import { WebMcp, StockChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(StockChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
