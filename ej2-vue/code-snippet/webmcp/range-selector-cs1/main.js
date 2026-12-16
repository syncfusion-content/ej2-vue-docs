import { createApp } from 'vue';
import { WebMcp, RangeNavigatorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(RangeNavigatorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
