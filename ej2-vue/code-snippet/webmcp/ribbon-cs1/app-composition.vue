<template>
    <div>
        <EjsRibbon v-webmcp="webMcpOptions" :tabs="tabs"></EjsRibbon>
    </div>
</template>
<script setup>
import { RibbonComponent as EjsRibbon } from '@syncfusion/ej2-vue-ribbon';

const tabs = [{
    header: 'Home',
    groups: [{
        header: 'Clipboard',
        collections: [{ items: [
            { id: 'cut', type: 'Button', buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' } },
            { id: 'copy', type: 'Button', buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' } }
        ] }]
    }]
}];
const webMcpOptions = {
    name: 'ribbon',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['ribbon.groups.read', 'ribbon.groups.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update'],
        Editor: ['ribbon.groups.create', 'ribbon.groups.delete', 'ribbon.groups.read', 'ribbon.groups.update', 'ribbon.items.create', 'ribbon.items.delete', 'ribbon.items.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
