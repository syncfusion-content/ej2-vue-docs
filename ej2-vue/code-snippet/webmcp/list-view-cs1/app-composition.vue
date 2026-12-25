<template>
    <div>
        <EjsListView v-webmcp="webMcpOptions" :dataSource="dataSource" :fields="fields" :showCheckBox="true"></EjsListView>
    </div>
</template>
<script setup>
import { ListViewComponent as EjsListView } from '@syncfusion/ej2-vue-lists';

const dataSource = [
    { id: 'l1', text: 'Reply to the support ticket' },
    { id: 'l2', text: 'Review the pull request' },
    { id: 'l3', text: 'Book the meeting room' }
];
const fields = { id: 'id', text: 'text' };

const webMcpOptions = {
    name: 'tasks',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update'],
        Editor: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update']
    },
    fields: { id: 'public', text: 'public' },
    allowRawDataRead: true
};
</script>
