import { createApp } from 'vue';
import { WebMcp, DocumentEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { DocumentEditorComponent, Editor, Selection, Search, EditorHistory, SfdtExport } from '@syncfusion/ej2-vue-documenteditor';

const App = {
    template: `
    <div>
        <ejs-documenteditor v-webmcp="webMcpOptions"
            height="400px"
            :isReadOnly="false"
            :enableEditor="true"
            :enableSelection="true"
            :enableSearch="true"
            :enableEditorHistory="true"
            :enableSfdtExport="true">
        </ejs-documenteditor>
    </div>
`,
    components: { 'ejs-documenteditor': DocumentEditorComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'docx-editor',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
                    Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { DocumentEditor: [Editor, Selection, Search, EditorHistory, SfdtExport] }
};

WebMcp.Inject(DocumentEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
