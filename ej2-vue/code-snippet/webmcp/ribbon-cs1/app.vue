<template>
    <div>
        <ejs-ribbon v-webmcp="webMcpOptions" :tabs="tabs"></ejs-ribbon>
    </div>
</template>
<script>
import { RibbonComponent } from '@syncfusion/ej2-vue-ribbon';

export default {
    components: { 'ejs-ribbon': RibbonComponent },
    data() {
        return {
            tabs: [{
                header: 'Home',
                groups: [{
                    header: 'Clipboard',
                    collections: [{ items: [
                        { id: 'cut', type: 'Button', buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' } },
                        { id: 'copy', type: 'Button', buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' } }
                    ] }]
                }]
            }],
            webMcpOptions: {
                name: 'ribbon',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['ribbon.groups.read', 'ribbon.groups.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update'],
                    Editor: ['ribbon.groups.create', 'ribbon.groups.delete', 'ribbon.groups.read', 'ribbon.groups.update', 'ribbon.items.create', 'ribbon.items.delete', 'ribbon.items.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};
</script>
