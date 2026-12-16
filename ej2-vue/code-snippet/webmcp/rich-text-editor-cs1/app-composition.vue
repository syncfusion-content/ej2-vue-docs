<template>
    <div>
        <EjsRichTextEditor v-webmcp="webMcpOptions"
            value="<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>">
        </EjsRichTextEditor>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { RichTextEditorComponent as EjsRichTextEditor, Toolbar, Link, Image, HtmlEditor, QuickToolbar } from '@syncfusion/ej2-vue-richtexteditor';

provide('richtexteditor', [Toolbar, Link, Image, HtmlEditor, QuickToolbar]);
const webMcpOptions = {
    name: 'rich-text-editor',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
        Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
