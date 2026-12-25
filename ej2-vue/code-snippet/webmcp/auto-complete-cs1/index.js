import { createApp } from 'vue';
import { WebMcp, AutoCompleteWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { AutoCompleteComponent } from '@syncfusion/ej2-vue-dropdowns';

const App = {
    template: `
    <div>
        <ejs-autocomplete v-webmcp="webMcpOptions" :dataSource="dataSource" :fields="fields" value="a" placeholder="Choose a fruit" width="250px"></ejs-autocomplete>
    </div>
`,
    components: { 'ejs-autocomplete': AutoCompleteComponent },
    data() {
        return {
            dataSource: [
                { id: 'a', name: 'Apple' },
                { id: 'b', name: 'Banana' },
                { id: 'c', name: 'Cherry' }
            ],
            fields: { value: 'id', text: 'name' },
            webMcpOptions: {
                name: 'fruit',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['autocomplete.items.read', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.value.read', 'autocomplete.view.update'],
                    Editor: ['autocomplete.items.create', 'autocomplete.items.read', 'autocomplete.items.update', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.state.update', 'autocomplete.value.delete', 'autocomplete.value.read', 'autocomplete.value.update', 'autocomplete.view.update']
                },
                fields: { id: 'public', name: 'public' },
                allowRawDataRead: true,
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(AutoCompleteWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
