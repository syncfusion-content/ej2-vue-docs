import { createApp } from 'vue';
import { WebMcp, ScheduleWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(ScheduleWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
