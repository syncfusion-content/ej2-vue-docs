import { createApp } from 'vue';
import { WebMcp, DialogWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { DialogComponent } from '@syncfusion/ej2-vue-popups';

const App = {
    template: `
    <div>
        <ejs-dialog v-webmcp="webMcpOptions"
            header="Delete file"
            content="Delete Report.docx? This cannot be undone."
            :showCloseIcon="true"
            width="320px"
            target="body"
            :buttons="buttons">
        </ejs-dialog>
    </div>
`,
    components: { 'ejs-dialog': DialogComponent },
    data() {
        return {
            buttons: [
                { buttonModel: { content: 'Delete', isPrimary: true } },
                { buttonModel: { content: 'Cancel' } }
            ],
            webMcpOptions: {
                name: 'dialog',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
                    Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(DialogWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
