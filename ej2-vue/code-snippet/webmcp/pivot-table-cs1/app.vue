<template>
    <div>
        <ejs-pivotview v-webmcp="webMcpOptions" :dataSourceSettings="dataSourceSettings" :height="300"></ejs-pivotview>
    </div>
</template>
<script>
import { PivotViewComponent } from '@syncfusion/ej2-vue-pivotview';

export default {
    components: { 'ejs-pivotview': PivotViewComponent },
    data() {
        return {
            dataSourceSettings: {
                dataSource: [
                    { Country: 'France', Year: 'FY 2025', Amount: 1200 },
                    { Country: 'France', Year: 'FY 2026', Amount: 1500 },
                    { Country: 'Germany', Year: 'FY 2025', Amount: 900 },
                    { Country: 'Germany', Year: 'FY 2026', Amount: 1100 }
                ],
                rows: [{ name: 'Country' }],
                columns: [{ name: 'Year' }],
                values: [{ name: 'Amount' }]
            },
            webMcpOptions: {
                name: 'pivot-table',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['pivot.calculatedFields.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update'],
                    Editor: ['pivot.calculatedFields.update', 'pivot.data.export', 'pivot.data.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};
</script>
