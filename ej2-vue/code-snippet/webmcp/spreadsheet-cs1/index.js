import { createApp } from 'vue';
import { WebMcp, SpreadsheetWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { SpreadsheetComponent } from '@syncfusion/ej2-vue-spreadsheet';

const App = {
    template: `
    <div>
        <ejs-spreadsheet v-webmcp="webMcpOptions" :sheets="sheets" height="400px"></ejs-spreadsheet>
    </div>
`,
    components: { 'ejs-spreadsheet': SpreadsheetComponent },
    data() {
        return {
            sheets: [{
                name: 'Price Details',
                rows: [
                    { cells: [{ value: 'Item' }, { value: 'Price' }] },
                    { cells: [{ value: 'Shoes' }, { value: '10' }] },
                    { cells: [{ value: 'Hat' }, { value: '5' }] }
                ]
            }],
            webMcpOptions: {
                name: 'spreadsheet',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['spreadsheet.cells.read', 'spreadsheet.formulas.read', 'spreadsheet.sheets.read', 'spreadsheet.view.update'],
                    Editor: ['spreadsheet.cells.read', 'spreadsheet.cells.update', 'spreadsheet.charts.create', 'spreadsheet.clipboard.read', 'spreadsheet.clipboard.write', 'spreadsheet.export.run', 'spreadsheet.format.update', 'spreadsheet.formulas.read', 'spreadsheet.sheets.create', 'spreadsheet.sheets.read', 'spreadsheet.structure.delete', 'spreadsheet.structure.update', 'spreadsheet.validation.update', 'spreadsheet.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(SpreadsheetWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
