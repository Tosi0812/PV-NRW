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
var format_schwimmendeAnlagen_1 = new ol.format.GeoJSON();
var features_schwimmendeAnlagen_1 = format_schwimmendeAnlagen_1.readFeatures(json_schwimmendeAnlagen_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_schwimmendeAnlagen_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_schwimmendeAnlagen_1.addFeatures(features_schwimmendeAnlagen_1);
var lyr_schwimmendeAnlagen_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_schwimmendeAnlagen_1, 
                style: style_schwimmendeAnlagen_1,
                popuplayertitle: 'schwimmende Anlagen',
                interactive: true,
    title: 'schwimmende Anlagen<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_0.png" /> unter 50<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_1.png" /> 50 -100<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_2.png" /> 100 - 250<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_3.png" /> 250 - 500<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_4.png" /> 500 - 1000<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_5.png" /> 1000 - 5000<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_6.png" /> 5000 - 10000<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_7.png" /> 10000 - 15000<br />\
    <img src="styles/legend/schwimmendeAnlagen_1_8.png" /> über 15000<br />' });
var format_AnlagenaufGroparkpltzen_2 = new ol.format.GeoJSON();
var features_AnlagenaufGroparkpltzen_2 = format_AnlagenaufGroparkpltzen_2.readFeatures(json_AnlagenaufGroparkpltzen_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnlagenaufGroparkpltzen_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnlagenaufGroparkpltzen_2.addFeatures(features_AnlagenaufGroparkpltzen_2);
var lyr_AnlagenaufGroparkpltzen_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnlagenaufGroparkpltzen_2, 
                style: style_AnlagenaufGroparkpltzen_2,
                popuplayertitle: 'Anlagen auf Großparkplätzen',
                interactive: true,
    title: 'Anlagen auf Großparkplätzen<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_0.png" /> unter 50<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_1.png" /> 50 -100<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_2.png" /> 100 - 250<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_3.png" /> 250 - 500<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_4.png" /> 500 - 1000<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_5.png" /> 1000 - 5000<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_6.png" /> 5000 - 10000<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_7.png" /> 10000 - 15000<br />\
    <img src="styles/legend/AnlagenaufGroparkpltzen_2_8.png" /> über 15000<br />' });
var format_Freiflchenanlage_3 = new ol.format.GeoJSON();
var features_Freiflchenanlage_3 = format_Freiflchenanlage_3.readFeatures(json_Freiflchenanlage_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Freiflchenanlage_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Freiflchenanlage_3.addFeatures(features_Freiflchenanlage_3);
var lyr_Freiflchenanlage_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Freiflchenanlage_3, 
                style: style_Freiflchenanlage_3,
                popuplayertitle: 'Freiflächenanlage',
                interactive: true,
    title: 'Freiflächenanlage<br />\
    <img src="styles/legend/Freiflchenanlage_3_0.png" /> unter 50<br />\
    <img src="styles/legend/Freiflchenanlage_3_1.png" /> 50 -100<br />\
    <img src="styles/legend/Freiflchenanlage_3_2.png" /> 100 - 250<br />\
    <img src="styles/legend/Freiflchenanlage_3_3.png" /> 250 - 500<br />\
    <img src="styles/legend/Freiflchenanlage_3_4.png" /> 500 - 1000<br />\
    <img src="styles/legend/Freiflchenanlage_3_5.png" /> 1000 - 5000<br />\
    <img src="styles/legend/Freiflchenanlage_3_6.png" /> 5000 - 10000<br />\
    <img src="styles/legend/Freiflchenanlage_3_7.png" /> 10000 - 15000<br />\
    <img src="styles/legend/Freiflchenanlage_3_8.png" /> über 15000<br />' });
var format_AnlagenanGebuden_4 = new ol.format.GeoJSON();
var features_AnlagenanGebuden_4 = format_AnlagenanGebuden_4.readFeatures(json_AnlagenanGebuden_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnlagenanGebuden_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnlagenanGebuden_4.addFeatures(features_AnlagenanGebuden_4);
var lyr_AnlagenanGebuden_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnlagenanGebuden_4, 
                style: style_AnlagenanGebuden_4,
                popuplayertitle: 'Anlagen an Gebäuden',
                interactive: true,
    title: 'Anlagen an Gebäuden<br />\
    <img src="styles/legend/AnlagenanGebuden_4_0.png" /> unter 50<br />\
    <img src="styles/legend/AnlagenanGebuden_4_1.png" /> 50 -100<br />\
    <img src="styles/legend/AnlagenanGebuden_4_2.png" /> 100 - 250<br />\
    <img src="styles/legend/AnlagenanGebuden_4_3.png" /> 250 - 500<br />\
    <img src="styles/legend/AnlagenanGebuden_4_4.png" /> 500 - 1000<br />\
    <img src="styles/legend/AnlagenanGebuden_4_5.png" /> 1000 - 5000<br />\
    <img src="styles/legend/AnlagenanGebuden_4_6.png" /> 5000 - 10000<br />\
    <img src="styles/legend/AnlagenanGebuden_4_7.png" /> 10000 - 15000<br />\
    <img src="styles/legend/AnlagenanGebuden_4_8.png" /> über 15000<br />' });
var group_PVAnlageninNRW = new ol.layer.Group({
                                layers: [lyr_schwimmendeAnlagen_1,lyr_AnlagenaufGroparkpltzen_2,lyr_Freiflchenanlage_3,lyr_AnlagenanGebuden_4,],
                                fold: 'open',
                                title: 'PV-Anlagen in NRW'});

lyr_OpenStreetMap_0.setVisible(true);lyr_schwimmendeAnlagen_1.setVisible(true);lyr_AnlagenaufGroparkpltzen_2.setVisible(true);lyr_Freiflchenanlage_3.setVisible(true);lyr_AnlagenanGebuden_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_PVAnlageninNRW];
lyr_schwimmendeAnlagen_1.set('fieldAliases', {'MaStR-Nr. der Einheit': 'MaStR-Nr. der Einheit', 'Anzeige-Name der Einheit': 'Anzeige-Name der Einheit', 'Bruttoleistung der Einheit': 'Bruttoleistung der Einheit', 'Nettonennleistung der Einheit': 'Nettonennleistung der Einheit', 'Inbetriebnahmedatum der Einheit': 'Inbetriebnahmedatum der Einheit', 'Art der Solaranlage': 'Art der Solaranlage', 'Anzahl der Solar-Module': 'Anzahl der Solar-Module', 'Hauptausrichtung der Solar-Module': 'Hauptausrichtung der Solar-Module', 'Art der Bodenfläche (der PV-Anlage)': 'Art der Bodenfläche (der PV-Anlage)', 'Koordinate: Breitengrad (WGS84)': 'Koordinate: Breitengrad (WGS84)', 'Koordinate: Längengrad (WGS84)': 'Koordinate: Längengrad (WGS84)', });
lyr_AnlagenaufGroparkpltzen_2.set('fieldAliases', {'MaStR-Nr. der Einheit': 'MaStR-Nr. der Einheit', 'Anzeige-Name der Einheit': 'Anzeige-Name der Einheit', 'Bruttoleistung der Einheit': 'Bruttoleistung der Einheit', 'Nettonennleistung der Einheit': 'Nettonennleistung der Einheit', 'Inbetriebnahmedatum der Einheit': 'Inbetriebnahmedatum der Einheit', 'Art der Solaranlage': 'Art der Solaranlage', 'Anzahl der Solar-Module': 'Anzahl der Solar-Module', 'Hauptausrichtung der Solar-Module': 'Hauptausrichtung der Solar-Module', 'Art der Bodenfläche (der PV-Anlage)': 'Art der Bodenfläche (der PV-Anlage)', 'Koordinate: Breitengrad (WGS84)': 'Koordinate: Breitengrad (WGS84)', 'Koordinate: Längengrad (WGS84)': 'Koordinate: Längengrad (WGS84)', });
lyr_Freiflchenanlage_3.set('fieldAliases', {'MaStR-Nr. der Einheit': 'MaStR-Nr. der Einheit', 'Anzeige-Name der Einheit': 'Anzeige-Name der Einheit', 'Bruttoleistung der Einheit': 'Bruttoleistung der Einheit', 'Nettonennleistung der Einheit': 'Nettonennleistung der Einheit', 'Inbetriebnahmedatum der Einheit': 'Inbetriebnahmedatum der Einheit', 'Art der Solaranlage': 'Art der Solaranlage', 'Anzahl der Solar-Module': 'Anzahl der Solar-Module', 'Hauptausrichtung der Solar-Module': 'Hauptausrichtung der Solar-Module', 'Art der Bodenfläche (der PV-Anlage)': 'Art der Bodenfläche (der PV-Anlage)', 'Koordinate: Breitengrad (WGS84)': 'Koordinate: Breitengrad (WGS84)', 'Koordinate: Längengrad (WGS84)': 'Koordinate: Längengrad (WGS84)', });
lyr_AnlagenanGebuden_4.set('fieldAliases', {'MaStR-Nr. der Einheit': 'MaStR-Nr. der Einheit', 'Anzeige-Name der Einheit': 'Anzeige-Name der Einheit', 'Bruttoleistung der Einheit': 'Bruttoleistung der Einheit', 'Nettonennleistung der Einheit': 'Nettonennleistung der Einheit', 'Inbetriebnahmedatum der Einheit': 'Inbetriebnahmedatum der Einheit', 'Art der Solaranlage': 'Art der Solaranlage', 'Anzahl der Solar-Module': 'Anzahl der Solar-Module', 'Hauptausrichtung der Solar-Module': 'Hauptausrichtung der Solar-Module', 'Art der Bodenfläche (der PV-Anlage)': 'Art der Bodenfläche (der PV-Anlage)', 'Koordinate: Breitengrad (WGS84)': 'Koordinate: Breitengrad (WGS84)', 'Koordinate: Längengrad (WGS84)': 'Koordinate: Längengrad (WGS84)', });
lyr_schwimmendeAnlagen_1.set('fieldImages', {'MaStR-Nr. der Einheit': 'TextEdit', 'Anzeige-Name der Einheit': 'TextEdit', 'Bruttoleistung der Einheit': 'TextEdit', 'Nettonennleistung der Einheit': 'Range', 'Inbetriebnahmedatum der Einheit': 'TextEdit', 'Art der Solaranlage': 'TextEdit', 'Anzahl der Solar-Module': 'Range', 'Hauptausrichtung der Solar-Module': 'TextEdit', 'Art der Bodenfläche (der PV-Anlage)': 'TextEdit', 'Koordinate: Breitengrad (WGS84)': 'TextEdit', 'Koordinate: Längengrad (WGS84)': 'TextEdit', });
lyr_AnlagenaufGroparkpltzen_2.set('fieldImages', {'MaStR-Nr. der Einheit': 'TextEdit', 'Anzeige-Name der Einheit': 'TextEdit', 'Bruttoleistung der Einheit': 'TextEdit', 'Nettonennleistung der Einheit': 'TextEdit', 'Inbetriebnahmedatum der Einheit': 'TextEdit', 'Art der Solaranlage': 'TextEdit', 'Anzahl der Solar-Module': 'Range', 'Hauptausrichtung der Solar-Module': 'TextEdit', 'Art der Bodenfläche (der PV-Anlage)': 'TextEdit', 'Koordinate: Breitengrad (WGS84)': 'TextEdit', 'Koordinate: Längengrad (WGS84)': 'TextEdit', });
lyr_Freiflchenanlage_3.set('fieldImages', {'MaStR-Nr. der Einheit': 'TextEdit', 'Anzeige-Name der Einheit': 'TextEdit', 'Bruttoleistung der Einheit': 'TextEdit', 'Nettonennleistung der Einheit': 'TextEdit', 'Inbetriebnahmedatum der Einheit': 'TextEdit', 'Art der Solaranlage': 'TextEdit', 'Anzahl der Solar-Module': 'Range', 'Hauptausrichtung der Solar-Module': 'TextEdit', 'Art der Bodenfläche (der PV-Anlage)': 'TextEdit', 'Koordinate: Breitengrad (WGS84)': 'TextEdit', 'Koordinate: Längengrad (WGS84)': 'TextEdit', });
lyr_AnlagenanGebuden_4.set('fieldImages', {'MaStR-Nr. der Einheit': 'TextEdit', 'Anzeige-Name der Einheit': 'TextEdit', 'Bruttoleistung der Einheit': 'TextEdit', 'Nettonennleistung der Einheit': 'TextEdit', 'Inbetriebnahmedatum der Einheit': 'TextEdit', 'Art der Solaranlage': 'TextEdit', 'Anzahl der Solar-Module': 'Range', 'Hauptausrichtung der Solar-Module': 'TextEdit', 'Art der Bodenfläche (der PV-Anlage)': 'TextEdit', 'Koordinate: Breitengrad (WGS84)': 'TextEdit', 'Koordinate: Längengrad (WGS84)': 'TextEdit', });
lyr_schwimmendeAnlagen_1.set('fieldLabels', {'MaStR-Nr. der Einheit': 'header label - visible with data', 'Anzeige-Name der Einheit': 'header label - visible with data', 'Bruttoleistung der Einheit': 'header label - visible with data', 'Nettonennleistung der Einheit': 'header label - visible with data', 'Inbetriebnahmedatum der Einheit': 'header label - visible with data', 'Art der Solaranlage': 'hidden field', 'Anzahl der Solar-Module': 'header label - visible with data', 'Hauptausrichtung der Solar-Module': 'header label - visible with data', 'Art der Bodenfläche (der PV-Anlage)': 'header label - visible with data', 'Koordinate: Breitengrad (WGS84)': 'hidden field', 'Koordinate: Längengrad (WGS84)': 'hidden field', });
lyr_AnlagenaufGroparkpltzen_2.set('fieldLabels', {'MaStR-Nr. der Einheit': 'header label - visible with data', 'Anzeige-Name der Einheit': 'header label - visible with data', 'Bruttoleistung der Einheit': 'header label - visible with data', 'Nettonennleistung der Einheit': 'header label - visible with data', 'Inbetriebnahmedatum der Einheit': 'header label - visible with data', 'Art der Solaranlage': 'hidden field', 'Anzahl der Solar-Module': 'header label - visible with data', 'Hauptausrichtung der Solar-Module': 'header label - visible with data', 'Art der Bodenfläche (der PV-Anlage)': 'header label - visible with data', 'Koordinate: Breitengrad (WGS84)': 'hidden field', 'Koordinate: Längengrad (WGS84)': 'hidden field', });
lyr_Freiflchenanlage_3.set('fieldLabels', {'MaStR-Nr. der Einheit': 'header label - visible with data', 'Anzeige-Name der Einheit': 'header label - visible with data', 'Bruttoleistung der Einheit': 'header label - visible with data', 'Nettonennleistung der Einheit': 'header label - visible with data', 'Inbetriebnahmedatum der Einheit': 'header label - visible with data', 'Art der Solaranlage': 'hidden field', 'Anzahl der Solar-Module': 'header label - visible with data', 'Hauptausrichtung der Solar-Module': 'header label - visible with data', 'Art der Bodenfläche (der PV-Anlage)': 'header label - visible with data', 'Koordinate: Breitengrad (WGS84)': 'hidden field', 'Koordinate: Längengrad (WGS84)': 'hidden field', });
lyr_AnlagenanGebuden_4.set('fieldLabels', {'MaStR-Nr. der Einheit': 'header label - visible with data', 'Anzeige-Name der Einheit': 'header label - visible with data', 'Bruttoleistung der Einheit': 'header label - visible with data', 'Nettonennleistung der Einheit': 'header label - visible with data', 'Inbetriebnahmedatum der Einheit': 'header label - visible with data', 'Art der Solaranlage': 'hidden field', 'Anzahl der Solar-Module': 'header label - visible with data', 'Hauptausrichtung der Solar-Module': 'header label - visible with data', 'Art der Bodenfläche (der PV-Anlage)': 'header label - visible with data', 'Koordinate: Breitengrad (WGS84)': 'hidden field', 'Koordinate: Längengrad (WGS84)': 'hidden field', });
lyr_AnlagenanGebuden_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});