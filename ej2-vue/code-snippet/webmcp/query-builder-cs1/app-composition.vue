<template>
    <div>
        <EjsQueryBuilder v-webmcp="webMcpOptions" :columns="columns" :rule="rule"></EjsQueryBuilder>
    </div>
</template>
<script setup>
import { QueryBuilderComponent as EjsQueryBuilder } from '@syncfusion/ej2-vue-querybuilder';

const columns = [
    { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
    { field: 'City', label: 'City', type: 'string' }
];
const rule = { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] };
const webMcpOptions = {
    name: 'query-builder',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
        Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
