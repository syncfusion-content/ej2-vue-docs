import { createApp } from 'vue';
import { WebMcp, MapsWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { MapsComponent, Zoom, Selection, Marker } from '@syncfusion/ej2-vue-maps';

const App = {
    template: `
    <div>
        <ejs-maps v-webmcp="webMcpOptions" :zoomSettings="zoomSettings" :layers="layers"></ejs-maps>
    </div>
`,
    components: { 'ejs-maps': MapsComponent },
    data() {
        return {
            zoomSettings: { enable: true },
            layers: [{
                shapeData: {
                    type: 'FeatureCollection',
                    features: [
                        { type: 'Feature', properties: { name: 'North' }, geometry: { type: 'Polygon', coordinates: [[[0, 20], [40, 20], [40, 50], [0, 50], [0, 20]]] } },
                        { type: 'Feature', properties: { name: 'South' }, geometry: { type: 'Polygon', coordinates: [[[0, -10], [40, -10], [40, 18], [0, 18], [0, -10]]] } }
                    ]
                },
                shapePropertyPath: 'name',
                shapeDataPath: 'region',
                dataSource: [{ region: 'North', sales: 120 }, { region: 'South', sales: 80 }],
                shapeSettings: { colorValuePath: 'sales', colorMapping: [{ from: 0, to: 100, color: '#90caf9' }, { from: 101, to: 200, color: '#1e88e5' }] },
                markerSettings: [{ visible: true, dataSource: [{ latitude: 35, longitude: 20, name: 'Office' }] }]
            }],
            webMcpOptions: {
                name: 'maps',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['maps.data.read', 'maps.layers.read', 'maps.layers.update', 'maps.selection.update', 'maps.view.update'],
                    Editor: ['maps.data.read', 'maps.data.update', 'maps.layers.create', 'maps.layers.delete', 'maps.layers.read', 'maps.layers.update', 'maps.map.export', 'maps.markers.create', 'maps.markers.delete', 'maps.markers.update', 'maps.selection.update', 'maps.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { maps: [Zoom, Selection, Marker] }
};

WebMcp.Inject(MapsWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
