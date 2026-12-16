import { createApp } from 'vue';
import { WebMcp, RichTextEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { RichTextEditorComponent, Toolbar, Link, Image, HtmlEditor, QuickToolbar } from '@syncfusion/ej2-vue-richtexteditor';

const App = {
    template: `
    <div>
        <ejs-richtexteditor v-webmcp="webMcpOptions"
            value="<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>">
        </ejs-richtexteditor>
    </div>
`,
    components: { 'ejs-richtexteditor': RichTextEditorComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'rich-text-editor',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
                    Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { richtexteditor: [Toolbar, Link, Image, HtmlEditor, QuickToolbar] }
};

WebMcp.Inject(RichTextEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
