var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Catchments_1 = new ol.format.GeoJSON();
var features_Catchments_1 = format_Catchments_1.readFeatures(json_Catchments_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Catchments_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Catchments_1.addFeatures(features_Catchments_1);
var lyr_Catchments_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Catchments_1, 
                style: style_Catchments_1,
                popuplayertitle: 'Catchments',
                interactive: true,
                title: '<img src="styles/legend/Catchments_1.png" /> Catchments'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Catchments_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Catchments_1];
lyr_Catchments_1.set('fieldAliases', {'DRAINTYPE': 'DRAINTYPE', 'BASINID': 'BASINID', 'BASINAREA': 'BASINAREA', 'BASINSLOP': 'BASINSLOP', 'MFDIST': 'MFDIST', 'MFDSLOPE': 'MFDSLOPE', 'CENTDIST': 'CENTDIST', 'CENTOUT': 'CENTOUT', 'SLCENTOUT': 'SLCENTOUT', 'PSOUTH': 'PSOUTH', 'PNORTH': 'PNORTH', 'MSTDIST': 'MSTDIST', 'MSTSLOPE': 'MSTSLOPE', 'BASINLEN': 'BASINLEN', 'SHAPEFACT': 'SHAPEFACT', 'SINUOSITY': 'SINUOSITY', 'PERIMETER': 'PERIMETER', 'MEANELEV': 'MEANELEV', 'CENTROIDX': 'CENTROIDX', 'CENTROIDY': 'CENTROIDY', 'BASINNAME': 'BASINNAME', 'LAGTIME': 'LAGTIME', 'TC': 'TC', 'CN': 'CN', 'IA': 'IA', 'DTHETA': 'DTHETA', 'PSIF': 'PSIF', 'XKSAT': 'XKSAT', 'RTIMP': 'RTIMP', 'ADJSLOPE': 'ADJSLOPE', 'CLARKR': 'CLARKR', 'PRECIP': 'PRECIP', 'LA_LATERAL': 'LA_LATERAL', 'LA_LOC': 'LA_LOC', 'LA_RAIND': 'LA_RAIND', 'LA_TC': 'LA_TC', 'LA_IMPRV': 'LA_IMPRV', 'LA_SOIL': 'LA_SOIL', 'LA_HYDROG': 'LA_HYDROG', 'HYDROVOL': 'HYDROVOL', 'HYDROTP': 'HYDROTP', 'HYDROPEAK': 'HYDROPEAK', 'HYDROACFT': 'HYDROACFT', 'HYDROACFPS': 'HYDROACFPS', 'HYDROINCH': 'HYDROINCH', });
lyr_Catchments_1.set('fieldImages', {'DRAINTYPE': 'TextEdit', 'BASINID': 'TextEdit', 'BASINAREA': 'TextEdit', 'BASINSLOP': 'TextEdit', 'MFDIST': 'TextEdit', 'MFDSLOPE': 'TextEdit', 'CENTDIST': 'TextEdit', 'CENTOUT': 'TextEdit', 'SLCENTOUT': 'TextEdit', 'PSOUTH': 'TextEdit', 'PNORTH': 'TextEdit', 'MSTDIST': 'TextEdit', 'MSTSLOPE': 'TextEdit', 'BASINLEN': 'TextEdit', 'SHAPEFACT': 'TextEdit', 'SINUOSITY': 'TextEdit', 'PERIMETER': 'TextEdit', 'MEANELEV': 'TextEdit', 'CENTROIDX': 'TextEdit', 'CENTROIDY': 'TextEdit', 'BASINNAME': 'TextEdit', 'LAGTIME': 'TextEdit', 'TC': 'TextEdit', 'CN': 'TextEdit', 'IA': 'TextEdit', 'DTHETA': 'TextEdit', 'PSIF': 'TextEdit', 'XKSAT': 'TextEdit', 'RTIMP': 'TextEdit', 'ADJSLOPE': 'TextEdit', 'CLARKR': 'TextEdit', 'PRECIP': 'TextEdit', 'LA_LATERAL': 'TextEdit', 'LA_LOC': 'TextEdit', 'LA_RAIND': 'TextEdit', 'LA_TC': 'TextEdit', 'LA_IMPRV': 'TextEdit', 'LA_SOIL': 'TextEdit', 'LA_HYDROG': 'TextEdit', 'HYDROVOL': 'TextEdit', 'HYDROTP': 'TextEdit', 'HYDROPEAK': 'TextEdit', 'HYDROACFT': 'TextEdit', 'HYDROACFPS': 'TextEdit', 'HYDROINCH': 'TextEdit', });
lyr_Catchments_1.set('fieldLabels', {'DRAINTYPE': 'no label', 'BASINID': 'no label', 'BASINAREA': 'no label', 'BASINSLOP': 'no label', 'MFDIST': 'no label', 'MFDSLOPE': 'no label', 'CENTDIST': 'no label', 'CENTOUT': 'no label', 'SLCENTOUT': 'no label', 'PSOUTH': 'no label', 'PNORTH': 'no label', 'MSTDIST': 'no label', 'MSTSLOPE': 'no label', 'BASINLEN': 'no label', 'SHAPEFACT': 'no label', 'SINUOSITY': 'no label', 'PERIMETER': 'no label', 'MEANELEV': 'no label', 'CENTROIDX': 'no label', 'CENTROIDY': 'no label', 'BASINNAME': 'no label', 'LAGTIME': 'no label', 'TC': 'no label', 'CN': 'no label', 'IA': 'no label', 'DTHETA': 'no label', 'PSIF': 'no label', 'XKSAT': 'no label', 'RTIMP': 'no label', 'ADJSLOPE': 'no label', 'CLARKR': 'no label', 'PRECIP': 'no label', 'LA_LATERAL': 'no label', 'LA_LOC': 'no label', 'LA_RAIND': 'no label', 'LA_TC': 'no label', 'LA_IMPRV': 'no label', 'LA_SOIL': 'no label', 'LA_HYDROG': 'no label', 'HYDROVOL': 'no label', 'HYDROTP': 'no label', 'HYDROPEAK': 'no label', 'HYDROACFT': 'no label', 'HYDROACFPS': 'no label', 'HYDROINCH': 'no label', });
lyr_Catchments_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});