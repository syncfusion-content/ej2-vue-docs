import { createApp } from 'vue';
import { WebMcp, DropDownButtonWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { DropDownButtonComponent } from '@syncfusion/ej2-vue-splitbuttons';

const App = {
    template: `
    <div>
        <ejs-dropdownbutton v-webmcp="webMcpOptions" :items="items" content="Actions"></ejs-dropdownbutton>
    </div>
`,
    components: { 'ejs-dropdownbutton': DropDownButtonComponent },
    data() {
        return {
            items: [
                { id: 'edit', text: 'Edit' },
                { separator: true },
                { id: 'delete', text: 'Delete' }
            ],
            webMcpOptions: {
                name: 'actions',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
                    Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
                }
            }
        };
    }
};

WebMcp.Inject(DropDownButtonWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
