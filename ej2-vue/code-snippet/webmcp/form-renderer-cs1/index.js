import { createApp } from 'vue';
import { WebMcp, FormRendererWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { FormRendererComponent } from '@syncfusion/ej2-vue-form-renderer';

const App = {
    template: `
    <div>
        <ejs-formrenderer v-webmcp="webMcpOptions" :schema="schema" @submit="submit"></ejs-formrenderer>
    </div>
`,
    components: { 'ejs-formrenderer': FormRendererComponent },
    data() {
        return {
            schema: {
                version: '0.1.0',
                properties: {
                    firstName: { id: 'tb_first', name: 'firstName', type: 'string', label: 'First name', widget: 'textbox', required: true },
                    email: { id: 'tb_email', name: 'email', type: 'string', label: 'Email', widget: 'textbox' },
                    country: { id: 'dd_country', name: 'country', type: 'string', label: 'Country', widget: 'dropdown', options: ['India', 'United States'] }
                },
                layout: [{ type: 'field', propertyId: 'firstName' }, { type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'country' }]
            },
            webMcpOptions: {
                name: 'form-renderer',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['formRenderer.data.read', 'formRenderer.fields.read', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run'],
                    Editor: ['formRenderer.data.read', 'formRenderer.data.reset', 'formRenderer.data.update', 'formRenderer.fields.read', 'formRenderer.form.submit', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    methods: {
        submit: (data) => console.log(data)
    }
};

WebMcp.Inject(FormRendererWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
