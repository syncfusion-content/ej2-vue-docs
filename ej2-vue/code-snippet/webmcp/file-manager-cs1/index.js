import { createApp } from 'vue';
import { WebMcp, FileManagerWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { FileManagerComponent, DetailsView, NavigationPane, Toolbar } from '@syncfusion/ej2-vue-filemanager';

const App = {
    template: `
    <div>
        <ejs-filemanager v-webmcp="webMcpOptions"
            view="Details"
            height="380px"
            :fileSystemData="fileSystemData">
        </ejs-filemanager>
    </div>
`,
    components: { 'ejs-filemanager': FileManagerComponent },
    data() {
        return {
            fileSystemData: [
                { id: '0', name: 'Files', isFile: false, hasChild: true, type: '', size: 0, dateModified: '2026-04-01T10:00:00', dateCreated: '2026-04-01T10:00:00', filterPath: '' },
                { id: '1', parentId: '0', name: 'Documents', isFile: false, hasChild: false, type: '', size: 0, dateModified: '2026-04-01T10:00:00', dateCreated: '2026-04-01T10:00:00', filterPath: '\\' },
                { id: '2', parentId: '0', name: 'Report.docx', isFile: true, hasChild: false, type: '.docx', size: 1200, dateModified: '2026-04-02T10:00:00', dateCreated: '2026-04-02T10:00:00', filterPath: '\\' },
                { id: '3', parentId: '0', name: 'Budget.xlsx', isFile: true, hasChild: false, type: '.xlsx', size: 800, dateModified: '2026-04-03T10:00:00', dateCreated: '2026-04-03T10:00:00', filterPath: '\\' }
            ],
            webMcpOptions: {
                name: 'file-manager',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['filemanager.dialog.close', 'filemanager.items.read', 'filemanager.menu.update', 'filemanager.path.read', 'filemanager.selection.update', 'filemanager.toolbar.update', 'filemanager.view.update'],
                    Editor: ['filemanager.dialog.close', 'filemanager.folders.create', 'filemanager.items.delete', 'filemanager.items.download', 'filemanager.items.read', 'filemanager.items.rename', 'filemanager.items.upload', 'filemanager.menu.update', 'filemanager.path.read', 'filemanager.selection.update', 'filemanager.toolbar.update', 'filemanager.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { filemanager: [DetailsView, NavigationPane, Toolbar] }
};

WebMcp.Inject(FileManagerWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
