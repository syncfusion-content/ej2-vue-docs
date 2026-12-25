<template>
    <div>
        <EjsDropDownButton v-webmcp="webMcpOptions" :items="items" content="Actions"></EjsDropDownButton>
    </div>
</template>
<script setup>
import { DropDownButtonComponent as EjsDropDownButton } from '@syncfusion/ej2-vue-splitbuttons';

const items = [
    { id: 'edit', text: 'Edit' },
    { separator: true },
    { id: 'delete', text: 'Delete' }
];

const webMcpOptions = {
    name: 'actions',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
        Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
    }
};
</script>
