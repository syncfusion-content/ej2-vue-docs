import { createApp } from 'vue';
import { WebMcp, NumericTextBoxWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(NumericTextBoxWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
