import { createApp } from 'vue';
import { WebMcp, DropDownButtonWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(DropDownButtonWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
