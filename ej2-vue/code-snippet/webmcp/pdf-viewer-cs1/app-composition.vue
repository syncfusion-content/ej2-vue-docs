<template>
    <div>
        <EjsPdfViewer v-webmcp="webMcpOptions"
            documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
            resourceUrl="https://cdn.syncfusion.com/ej2/35.1.37/dist/ej2-pdfviewer-lib"
            height="500px">
        </EjsPdfViewer>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { PdfViewerComponent as EjsPdfViewer, Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print } from '@syncfusion/ej2-vue-pdfviewer';

provide('PdfViewer', [Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print]);
const webMcpOptions = {
    name: 'pdf-viewer',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['pdfviewer.annotations.read', 'pdfviewer.document.read', 'pdfviewer.forms.read', 'pdfviewer.text.read', 'pdfviewer.view.update'],
        Editor: ['pdfviewer.annotations.delete', 'pdfviewer.annotations.read', 'pdfviewer.annotations.write', 'pdfviewer.document.export', 'pdfviewer.document.read', 'pdfviewer.forms.delete', 'pdfviewer.forms.read', 'pdfviewer.forms.write', 'pdfviewer.history.update', 'pdfviewer.pages.extract', 'pdfviewer.redaction.apply', 'pdfviewer.redaction.write', 'pdfviewer.text.read', 'pdfviewer.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
