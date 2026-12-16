<template>
    <div>
        <EjsDialog v-webmcp="webMcpOptions"
            header="Delete file"
            content="Delete Report.docx? This cannot be undone."
            :showCloseIcon="true"
            width="320px"
            target="body"
            :buttons="buttons">
        </EjsDialog>
    </div>
</template>
<script setup>
import { DialogComponent as EjsDialog } from '@syncfusion/ej2-vue-popups';

const buttons = [
    { buttonModel: { content: 'Delete', isPrimary: true } },
    { buttonModel: { content: 'Cancel' } }
];
const webMcpOptions = {
    name: 'dialog',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
        Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
