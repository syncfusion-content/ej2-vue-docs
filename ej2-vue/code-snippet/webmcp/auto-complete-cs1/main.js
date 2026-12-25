import { createApp } from 'vue';
import { WebMcp, AutoCompleteWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(AutoCompleteWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
