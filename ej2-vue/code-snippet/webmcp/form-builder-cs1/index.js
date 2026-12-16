import { createApp } from 'vue';
import { WebMcp, FormBuilderWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { FormBuilderComponent } from '@syncfusion/ej2-vue-form-builder';

const App = {
    template: `
    <div>
        <ejs-formbuilder v-webmcp="webMcpOptions" :schema="schema"></ejs-formbuilder>
    </div>
`,
    components: { 'ejs-formbuilder': FormBuilderComponent },
    data() {
        return {
            schema: {
                version: '0.1.0',
                properties: {
                    email: { id: 'textbox_1', name: 'email', type: 'string', label: 'Email Address', widget: 'textbox' },
                    phone: { id: 'textbox_2', name: 'phone', type: 'string', label: 'Phone', widget: 'textbox' }
                },
                layout: [{ type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'phone' }],
                settings: { name: 'Contact' }
            },
            webMcpOptions: {
                name: 'form-builder',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.view.update'],
                    Editor: ['formBuilder.fields.create', 'formBuilder.fields.delete', 'formBuilder.fields.update', 'formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.schema.update', 'formBuilder.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(FormBuilderWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
