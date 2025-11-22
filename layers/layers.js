var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Koordinat_Greehill_1 = new ol.format.GeoJSON();
var features_Koordinat_Greehill_1 = format_Koordinat_Greehill_1.readFeatures(json_Koordinat_Greehill_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koordinat_Greehill_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koordinat_Greehill_1.addFeatures(features_Koordinat_Greehill_1);
var lyr_Koordinat_Greehill_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koordinat_Greehill_1, 
                style: style_Koordinat_Greehill_1,
                popuplayertitle: 'Koordinat _Greehill',
                interactive: true,
                title: '<img src="styles/legend/Koordinat_Greehill_1.png" /> Koordinat _Greehill'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Koordinat_Greehill_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Koordinat_Greehill_1];
lyr_Koordinat_Greehill_1.set('fieldAliases', {'ID ASAL': 'ID ASAL', 'NAMA SAINT': 'NAMA SAINT', 'KOD_PRESIN': 'KOD_PRESIN', 'Longitude': 'Longitude', 'Latitude (': 'Latitude (', 'field_6': 'field_6', 'field_7': 'field_7', 'field_8': 'field_8', 'field_9': 'field_9', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', });
lyr_Koordinat_Greehill_1.set('fieldImages', {'ID ASAL': 'TextEdit', 'NAMA SAINT': 'TextEdit', 'KOD_PRESIN': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude (': 'TextEdit', 'field_6': 'TextEdit', 'field_7': 'TextEdit', 'field_8': 'TextEdit', 'field_9': 'TextEdit', 'field_10': 'TextEdit', 'field_11': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', 'field_14': 'TextEdit', 'field_15': 'TextEdit', });
lyr_Koordinat_Greehill_1.set('fieldLabels', {'ID ASAL': 'header label - always visible', 'NAMA SAINT': 'inline label - always visible', 'KOD_PRESIN': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Latitude (': 'inline label - always visible', 'field_6': 'no label', 'field_7': 'no label', 'field_8': 'no label', 'field_9': 'no label', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', });
lyr_Koordinat_Greehill_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});