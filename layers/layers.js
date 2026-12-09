var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Fond de carte (Esri World Topo)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: 'Tiles © Esri — Source: Esri, USGS, NOAA',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_Tempratureminimale2dcforteinversion_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Température minimale 2 déc. (forte inversion)<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_0.png" /> -19 à -17 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_1.png" /> -17 à -15 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_2.png" /> -15 à -13 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_3.png" /> -13 à -11 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_4.png" /> -11 à -9 °C</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/Tempratureminimale2dcforteinversion_1_5.png" /> -9 à -7 °C</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tempratureminimale2dcforteinversion_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_Tempratureminimale1erdcsansinversion_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Température minimale 1er déc. (sans inversion)<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_0.png" /> -19 à -17 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_1.png" /> -17 à -15 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_2.png" /> -15 à -13 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_3.png" /> -13 à -11 °C</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_4.png" /> -11 à -9 °C</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/Tempratureminimale1erdcsansinversion_2_5.png" /> -9 à -7 °C</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tempratureminimale1erdcsansinversion_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_PM108h1erdc_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 1er déc.<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h1erdc_3_0.png" /> 0 à 10 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h1erdc_3_1.png" /> 10 à 20 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h1erdc_3_2.png" /> 20 à 30 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h1erdc_3_3.png" /> 30 à 40 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h1erdc_3_4.png" /> 40 à 50 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/PM108h1erdc_3_5.png" /> > 50 µg/m³</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h1erdc_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_NO28h1erdc_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'NO2 à 8 h, 1er déc.<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h1erdc_4_0.png" /> 0 à 10 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h1erdc_4_1.png" /> 10 à 20 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h1erdc_4_2.png" /> 20 à 40 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h1erdc_4_3.png" /> 40 à 60 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h1erdc_4_4.png" /> 60 à 80 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/NO28h1erdc_4_5.png" /> > 80 µg/m³</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/NO28h1erdc_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_NO28h2dc_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'NO2 à 8 h, 2 déc.<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h2dc_5_0.png" /> 0 à 10 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h2dc_5_1.png" /> 10 à 20 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h2dc_5_2.png" /> 20 à 40 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h2dc_5_3.png" /> 40 à 60 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/NO28h2dc_5_4.png" /> 60 à 80 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/NO28h2dc_5_5.png" /> > 80 µg/m³</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/NO28h2dc_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_PM108h2dc_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 2 déc.<br />\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h2dc_6_0.png" /> 0 à 10 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h2dc_6_1.png" /> 10 à 20 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h2dc_6_2.png" /> 20 à 30 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h2dc_6_3.png" /> 30 à 40 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block;margin-right:8px"><img src="styles/legend/PM108h2dc_6_4.png" /> 40 à 50 µg/m³</span>\
    <span style="white-space:nowrap;display:inline-block"><img src="styles/legend/PM108h2dc_6_5.png" /> > 50 µg/m³</span>' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h2dc_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var format_Stationsmtoofficielles1erdc_7 = new ol.format.GeoJSON();
var features_Stationsmtoofficielles1erdc_7 = format_Stationsmtoofficielles1erdc_7.readFeatures(json_Stationsmtoofficielles1erdc_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stationsmtoofficielles1erdc_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stationsmtoofficielles1erdc_7.addFeatures(features_Stationsmtoofficielles1erdc_7);
var lyr_Stationsmtoofficielles1erdc_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stationsmtoofficielles1erdc_7, 
                style: style_Stationsmtoofficielles1erdc_7,
                popuplayertitle: 'Stations météo officielles, 1er déc.',
                interactive: true,
                title: '<img src="styles/legend/Stationsmtoofficielles1erdc_7.png" /> Stations météo officielles, 1er déc.'
            });
var format_Stationsmtoofficielles2dc_8 = new ol.format.GeoJSON();
var features_Stationsmtoofficielles2dc_8 = format_Stationsmtoofficielles2dc_8.readFeatures(json_Stationsmtoofficielles2dc_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stationsmtoofficielles2dc_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stationsmtoofficielles2dc_8.addFeatures(features_Stationsmtoofficielles2dc_8);
var lyr_Stationsmtoofficielles2dc_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stationsmtoofficielles2dc_8, 
                style: style_Stationsmtoofficielles2dc_8,
                popuplayertitle: 'Stations météo officielles, 2 déc.',
                interactive: true,
                title: '<img src="styles/legend/Stationsmtoofficielles2dc_8.png" /> Stations météo officielles, 2 déc.'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Tempratureminimale2dcforteinversion_1.setVisible(true);lyr_Tempratureminimale1erdcsansinversion_2.setVisible(false);lyr_PM108h1erdc_3.setVisible(false);lyr_NO28h1erdc_4.setVisible(false);lyr_NO28h2dc_5.setVisible(false);lyr_PM108h2dc_6.setVisible(false);lyr_Stationsmtoofficielles1erdc_7.setVisible(false);lyr_Stationsmtoofficielles2dc_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Tempratureminimale2dcforteinversion_1,lyr_Tempratureminimale1erdcsansinversion_2,lyr_PM108h1erdc_3,lyr_NO28h1erdc_4,lyr_NO28h2dc_5,lyr_PM108h2dc_6,lyr_Stationsmtoofficielles1erdc_7,lyr_Stationsmtoofficielles2dc_8];
lyr_Stationsmtoofficielles1erdc_7.set('fieldAliases', {'ID': 'ID', 'Station': 'Station', 'Reseau': 'Réseau', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Altitude_m': 'Altitude (m)', 'Date': 'Date', 'TN_nuit_C': 'Température minimale de la nuit (°C)', 'T_06UTC_C': 'Température à 8 h, heure de Sofia (°C)', 'Vent_06UTC_kmh': 'Vent à 8 h (km/h)', 'Type_TN': 'Type de mesure', 'Source_TN': 'Source', 'Source_T_06UTC': 'Source_T_06UTC', 'Source_position': 'Source_position', 'Controle': 'Remarque sur la donnée', });
lyr_Stationsmtoofficielles2dc_8.set('fieldAliases', {'ID': 'ID', 'Station': 'Station', 'Reseau': 'Réseau', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Altitude_m': 'Altitude (m)', 'Date': 'Date', 'TN_nuit_C': 'Température minimale de la nuit (°C)', 'Tmin_obs_jour_C': 'Tmin du jour observée (°C)', 'T_06UTC_C': 'Température à 8 h, heure de Sofia (°C)', 'Vent_06UTC_kmh': 'Vent à 8 h (km/h)', 'Type_TN': 'Type de mesure', 'Source_TN': 'Source', 'Source_T_06UTC': 'Source_T_06UTC', 'Source_position': 'Source_position', 'Controle': 'Remarque sur la donnée', });
lyr_Stationsmtoofficielles1erdc_7.set('fieldImages', {'ID': 'TextEdit', 'Station': 'TextEdit', 'Reseau': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'Altitude_m': 'TextEdit', 'Date': 'DateTime', 'TN_nuit_C': 'TextEdit', 'T_06UTC_C': 'TextEdit', 'Vent_06UTC_kmh': 'TextEdit', 'Type_TN': 'TextEdit', 'Source_TN': 'TextEdit', 'Source_T_06UTC': 'TextEdit', 'Source_position': 'TextEdit', 'Controle': 'TextEdit', });
lyr_Stationsmtoofficielles2dc_8.set('fieldImages', {'ID': 'TextEdit', 'Station': 'TextEdit', 'Reseau': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'Altitude_m': 'Range', 'Date': 'DateTime', 'TN_nuit_C': 'TextEdit', 'Tmin_obs_jour_C': 'Range', 'T_06UTC_C': 'TextEdit', 'Vent_06UTC_kmh': 'TextEdit', 'Type_TN': 'TextEdit', 'Source_TN': 'TextEdit', 'Source_T_06UTC': 'TextEdit', 'Source_position': 'TextEdit', 'Controle': 'TextEdit', });
lyr_Stationsmtoofficielles1erdc_7.set('fieldLabels', {'ID': 'hidden field', 'Station': 'header label - visible with data', 'Reseau': 'inline label - visible with data', 'Longitude': 'hidden field', 'Latitude': 'hidden field', 'Altitude_m': 'inline label - visible with data', 'Date': 'inline label - visible with data', 'TN_nuit_C': 'inline label - visible with data', 'T_06UTC_C': 'inline label - visible with data', 'Vent_06UTC_kmh': 'inline label - visible with data', 'Type_TN': 'inline label - visible with data', 'Source_TN': 'inline label - visible with data', 'Source_T_06UTC': 'hidden field', 'Source_position': 'hidden field', 'Controle': 'inline label - visible with data', });
lyr_Stationsmtoofficielles2dc_8.set('fieldLabels', {'ID': 'hidden field', 'Station': 'header label - visible with data', 'Reseau': 'inline label - visible with data', 'Longitude': 'hidden field', 'Latitude': 'hidden field', 'Altitude_m': 'inline label - visible with data', 'Date': 'inline label - visible with data', 'TN_nuit_C': 'inline label - visible with data', 'Tmin_obs_jour_C': 'inline label - visible with data', 'T_06UTC_C': 'inline label - visible with data', 'Vent_06UTC_kmh': 'inline label - visible with data', 'Type_TN': 'inline label - visible with data', 'Source_TN': 'inline label - visible with data', 'Source_T_06UTC': 'hidden field', 'Source_position': 'hidden field', 'Controle': 'inline label - visible with data', });
lyr_Stationsmtoofficielles2dc_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});