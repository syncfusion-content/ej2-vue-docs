import { createApp } from 'vue';
import { WebMcp, NumericTextBoxWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { NumericTextBoxComponent } from '@syncfusion/ej2-vue-inputs';

const App = {
    template: `
    <div>
        <ejs-numerictextbox v-webmcp="webMcpOptions" :value="10" :min="0" :max="100" :step="5" placeholder="Quantity" width="250px"></ejs-numerictextbox>
    </div>
`,
    components: { 'ejs-numerictextbox': NumericTextBoxComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'quantity',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['numerictextbox.value.read'],
                    Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
                },
                fields: { value: 'public' },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(NumericTextBoxWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
