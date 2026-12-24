<template>
    <div>
        <EjsKanban v-webmcp="webMcpOptions"
            :dataSource="dataSource"
            keyField="Status"
            :columns="columns"
            :cardSettings="cardSettings">
        </EjsKanban>
    </div>
</template>
<script setup>
import { KanbanComponent as EjsKanban } from '@syncfusion/ej2-vue-kanban';

const dataSource = [
    { Id: 'Task 1', Status: 'Open', Summary: 'Analyze the new requirements' },
    { Id: 'Task 2', Status: 'InProgress', Summary: 'Fix the login issue' },
    { Id: 'Task 3', Status: 'Close', Summary: 'Update the release notes' }
];
const columns = [
    { headerText: 'To Do', keyField: 'Open' },
    { headerText: 'In Progress', keyField: 'InProgress' },
    { headerText: 'Done', keyField: 'Close' }
];
const cardSettings = { headerField: 'Id', contentField: 'Summary' };
const webMcpOptions = {
    name: 'kanban',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['kanban.cards.read', 'kanban.dialog.update', 'kanban.view.update'],
        Editor: ['kanban.cards.create', 'kanban.cards.delete', 'kanban.cards.read', 'kanban.cards.update', 'kanban.columns.create', 'kanban.columns.delete', 'kanban.dialog.update', 'kanban.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
