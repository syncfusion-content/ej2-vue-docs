import { createApp } from 'vue';
import { WebMcp, SwitchWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { SwitchComponent } from '@syncfusion/ej2-vue-buttons';

const App = {
    template: `
    <div>
        <ejs-switch v-webmcp="webMcpOptions" :checked="true" onLabel="On" offLabel="Off"></ejs-switch>
    </div>
`,
    components: { 'ejs-switch': SwitchComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'switch',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['switch.labels.update', 'switch.state.read'],
                    Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(SwitchWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
