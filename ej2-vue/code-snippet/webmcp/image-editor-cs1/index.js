import { createApp } from 'vue';
import { WebMcp, ImageEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { ImageEditorComponent } from '@syncfusion/ej2-vue-image-editor';

const App = {
    template: `
    <div>
        <ejs-imageeditor v-webmcp="webMcpOptions" height="420px" ref="control" :created="openImage"></ejs-imageeditor>
    </div>
`,
    components: { 'ejs-imageeditor': ImageEditorComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'image',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['imageeditor.image.read', 'imageeditor.redactions.read', 'imageeditor.shapes.read', 'imageeditor.view.update'],
                    Editor: ['imageeditor.history.update', 'imageeditor.image.export', 'imageeditor.image.open', 'imageeditor.image.read', 'imageeditor.image.reset', 'imageeditor.image.update', 'imageeditor.redactions.delete', 'imageeditor.redactions.read', 'imageeditor.redactions.update', 'imageeditor.shapes.delete', 'imageeditor.shapes.read', 'imageeditor.shapes.update', 'imageeditor.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    methods: {
        openImage() {
            this.$refs.control.open('https://ej2.syncfusion.com/demos/src/image-editor/images/bridge.png');
        }
    }
};

WebMcp.Inject(ImageEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
