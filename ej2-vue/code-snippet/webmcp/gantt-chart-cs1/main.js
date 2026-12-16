import { createApp } from 'vue';
import { WebMcp, GanttWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(GanttWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
