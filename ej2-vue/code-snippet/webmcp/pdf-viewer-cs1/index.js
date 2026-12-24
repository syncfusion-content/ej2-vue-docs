import { createApp } from 'vue';
import { WebMcp, PdfViewerWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { PdfViewerComponent, Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print } from '@syncfusion/ej2-vue-pdfviewer';

const App = {
    template: `
    <div>
        <ejs-pdfviewer v-webmcp="webMcpOptions"
            documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
            resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
            height="500px">
        </ejs-pdfviewer>
    </div>
`,
    components: { 'ejs-pdfviewer': PdfViewerComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'pdf-viewer',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['pdfviewer.annotations.read', 'pdfviewer.document.read', 'pdfviewer.forms.read', 'pdfviewer.text.read', 'pdfviewer.view.update'],
                    Editor: ['pdfviewer.annotations.delete', 'pdfviewer.annotations.read', 'pdfviewer.annotations.write', 'pdfviewer.document.export', 'pdfviewer.document.read', 'pdfviewer.forms.delete', 'pdfviewer.forms.read', 'pdfviewer.forms.write', 'pdfviewer.history.update', 'pdfviewer.pages.extract', 'pdfviewer.redaction.apply', 'pdfviewer.redaction.write', 'pdfviewer.text.read', 'pdfviewer.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { PdfViewer: [Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print] }
};

WebMcp.Inject(PdfViewerWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
