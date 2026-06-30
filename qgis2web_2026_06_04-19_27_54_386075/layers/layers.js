ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([44.038775, 23.924009, 63.348525, 47.114991]);
var wms_layers = [];

var format_caspiansea_0 = new ol.format.GeoJSON();
var features_caspiansea_0 = format_caspiansea_0.readFeatures(json_caspiansea_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_caspiansea_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_caspiansea_0.addFeatures(features_caspiansea_0);
var lyr_caspiansea_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_caspiansea_0, 
                style: style_caspiansea_0,
                popuplayertitle: 'caspiansea',
                interactive: true,
                title: '<img src="styles/legend/caspiansea_0.png" /> caspiansea'
            });
var format_persiangulf_1 = new ol.format.GeoJSON();
var features_persiangulf_1 = format_persiangulf_1.readFeatures(json_persiangulf_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_persiangulf_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_persiangulf_1.addFeatures(features_persiangulf_1);
var lyr_persiangulf_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_persiangulf_1, 
                style: style_persiangulf_1,
                popuplayertitle: 'persiangulf',
                interactive: true,
                title: '<img src="styles/legend/persiangulf_1.png" /> persiangulf'
            });
var format_Shahrestan_Spatial_Academy_2 = new ol.format.GeoJSON();
var features_Shahrestan_Spatial_Academy_2 = format_Shahrestan_Spatial_Academy_2.readFeatures(json_Shahrestan_Spatial_Academy_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Shahrestan_Spatial_Academy_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shahrestan_Spatial_Academy_2.addFeatures(features_Shahrestan_Spatial_Academy_2);
var lyr_Shahrestan_Spatial_Academy_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shahrestan_Spatial_Academy_2, 
                style: style_Shahrestan_Spatial_Academy_2,
                popuplayertitle: 'Shahrestan_Spatial_Academy',
                interactive: true,
                title: '<img src="styles/legend/Shahrestan_Spatial_Academy_2.png" /> Shahrestan_Spatial_Academy'
            });
var format_landslidpoint_3 = new ol.format.GeoJSON();
var features_landslidpoint_3 = format_landslidpoint_3.readFeatures(json_landslidpoint_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_landslidpoint_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_landslidpoint_3.addFeatures(features_landslidpoint_3);
cluster_landslidpoint_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_landslidpoint_3
});
var lyr_landslidpoint_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_landslidpoint_3, 
                style: style_landslidpoint_3,
                popuplayertitle: 'landslid point',
                interactive: true,
                title: '<img src="styles/legend/landslidpoint_3.png" /> landslid point'
            });

lyr_caspiansea_0.setVisible(true);lyr_persiangulf_1.setVisible(true);lyr_Shahrestan_Spatial_Academy_2.setVisible(true);lyr_landslidpoint_3.setVisible(true);
var layersList = [lyr_caspiansea_0,lyr_persiangulf_1,lyr_Shahrestan_Spatial_Academy_2,lyr_landslidpoint_3];
lyr_caspiansea_0.set('fieldAliases', {'objectid': 'objectid', 'name': 'name', 'surf_elev': 'surf_elev', 'depth': 'depth', 'sqmi': 'sqmi', 'sqkm': 'sqkm', });
lyr_persiangulf_1.set('fieldAliases', {'ID': 'ID', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'ACRES': 'ACRES', 'HECTARES': 'HECTARES', 'name': 'name', 'name_farsi': 'name_farsi', 'name1': 'name1', 'name2': 'name2', });
lyr_Shahrestan_Spatial_Academy_2.set('fieldAliases', {'SHAHRESTAN': 'SHAHRESTAN', 'Area': 'Area', 'OSTAN': 'OSTAN', 'EMAIL': 'EMAIL', 'WEBSITE': 'WEBSITE', });
lyr_landslidpoint_3.set('fieldAliases', {'OM_KODASLI': 'OM_KODASLI', 'LONG': 'LONG', 'LAT': 'LAT', });
lyr_caspiansea_0.set('fieldImages', {'objectid': 'Range', 'name': 'TextEdit', 'surf_elev': 'Range', 'depth': 'Range', 'sqmi': 'TextEdit', 'sqkm': 'TextEdit', });
lyr_persiangulf_1.set('fieldImages', {'ID': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'ACRES': 'TextEdit', 'HECTARES': 'TextEdit', 'name': 'TextEdit', 'name_farsi': 'TextEdit', 'name1': 'TextEdit', 'name2': 'TextEdit', });
lyr_Shahrestan_Spatial_Academy_2.set('fieldImages', {'SHAHRESTAN': 'TextEdit', 'Area': 'TextEdit', 'OSTAN': 'TextEdit', 'EMAIL': 'TextEdit', 'WEBSITE': 'TextEdit', });
lyr_landslidpoint_3.set('fieldImages', {'OM_KODASLI': 'TextEdit', 'LONG': 'TextEdit', 'LAT': 'TextEdit', });
lyr_caspiansea_0.set('fieldLabels', {'objectid': 'no label', 'name': 'no label', 'surf_elev': 'no label', 'depth': 'no label', 'sqmi': 'no label', 'sqkm': 'no label', });
lyr_persiangulf_1.set('fieldLabels', {'ID': 'no label', 'AREA': 'header label - always visible', 'PERIMETER': 'inline label - always visible', 'ACRES': 'no label', 'HECTARES': 'no label', 'name': 'no label', 'name_farsi': 'inline label - always visible', 'name1': 'inline label - always visible', 'name2': 'no label', });
lyr_Shahrestan_Spatial_Academy_2.set('fieldLabels', {'SHAHRESTAN': 'no label', 'Area': 'header label - always visible', 'OSTAN': 'inline label - visible with data', 'EMAIL': 'no label', 'WEBSITE': 'no label', });
lyr_landslidpoint_3.set('fieldLabels', {'OM_KODASLI': 'inline label - always visible', 'LONG': 'header label - always visible', 'LAT': 'inline label - always visible', });
lyr_landslidpoint_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});