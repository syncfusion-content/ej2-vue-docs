import { createApp } from 'vue';
import { WebMcp, BlockEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { BlockEditorComponent } from '@syncfusion/ej2-vue-blockeditor';

const App = {
    template: `
    <div>
        <ejs-blockeditor v-webmcp="webMcpOptions" :blocks="blocks"></ejs-blockeditor>
    </div>
`,
    components: { 'ejs-blockeditor': BlockEditorComponent },
    data() {
        return {
            blocks: [
                { id: 'h1', blockType: 'Heading', properties: { level: 2 }, content: [{ contentType: 'Text', content: 'Project plan' }] },
                { id: 'p1', blockType: 'Paragraph', content: [{ contentType: 'Text', content: 'Ship the first release in April.' }] },
                { id: 'c1', blockType: 'Checklist', properties: { isChecked: true }, content: [{ contentType: 'Text', content: 'Write the specs' }] }
            ],
            webMcpOptions: {
                name: 'block-editor',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['blockeditor.blocks.read', 'blockeditor.document.read', 'blockeditor.selection.update', 'blockeditor.settings.update'],
                    Editor: ['blockeditor.blocks.create', 'blockeditor.blocks.delete', 'blockeditor.blocks.move', 'blockeditor.blocks.read', 'blockeditor.blocks.update', 'blockeditor.document.export', 'blockeditor.document.read', 'blockeditor.document.replace', 'blockeditor.selection.update', 'blockeditor.settings.update', 'blockeditor.text.format']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(BlockEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
