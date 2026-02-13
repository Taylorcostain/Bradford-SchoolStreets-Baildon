var wms_layers = [];


        var lyr_CartoLightAll_0 = new ol.layer.Tile({
            'title': 'Carto Light All',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_Name_BaildonCofEPrimarySchool_1 = new ol.format.GeoJSON();
var features_Name_BaildonCofEPrimarySchool_1 = format_Name_BaildonCofEPrimarySchool_1.readFeatures(json_Name_BaildonCofEPrimarySchool_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Name_BaildonCofEPrimarySchool_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Name_BaildonCofEPrimarySchool_1.addFeatures(features_Name_BaildonCofEPrimarySchool_1);
var lyr_Name_BaildonCofEPrimarySchool_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Name_BaildonCofEPrimarySchool_1, 
                style: style_Name_BaildonCofEPrimarySchool_1,
                popuplayertitle: 'Name_Baildon CofE Primary School',
                interactive: true,
                title: '<img src="styles/legend/Name_BaildonCofEPrimarySchool_1.png" /> Name_Baildon CofE Primary School'
            });
var format_BaildonCofEIsochrone_2 = new ol.format.GeoJSON();
var features_BaildonCofEIsochrone_2 = format_BaildonCofEIsochrone_2.readFeatures(json_BaildonCofEIsochrone_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BaildonCofEIsochrone_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BaildonCofEIsochrone_2.addFeatures(features_BaildonCofEIsochrone_2);
var lyr_BaildonCofEIsochrone_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BaildonCofEIsochrone_2, 
                style: style_BaildonCofEIsochrone_2,
                popuplayertitle: 'Baildon CofE Isochrone',
                interactive: true,
    title: 'Baildon CofE Isochrone<br />\
    <img src="styles/legend/BaildonCofEIsochrone_2_0.png" /> 400 m<br />\
    <img src="styles/legend/BaildonCofEIsochrone_2_1.png" /> 800 m<br />' });
var format_BaildonCofELocalPupilPostcodes_3 = new ol.format.GeoJSON();
var features_BaildonCofELocalPupilPostcodes_3 = format_BaildonCofELocalPupilPostcodes_3.readFeatures(json_BaildonCofELocalPupilPostcodes_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BaildonCofELocalPupilPostcodes_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BaildonCofELocalPupilPostcodes_3.addFeatures(features_BaildonCofELocalPupilPostcodes_3);
var lyr_BaildonCofELocalPupilPostcodes_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BaildonCofELocalPupilPostcodes_3, 
                style: style_BaildonCofELocalPupilPostcodes_3,
                popuplayertitle: 'Baildon CofE Local Pupil Postcodes',
                interactive: true,
    title: 'Baildon CofE Local Pupil Postcodes<br />\
    <img src="styles/legend/BaildonCofELocalPupilPostcodes_3_0.png" /> 400<br />\
    <img src="styles/legend/BaildonCofELocalPupilPostcodes_3_1.png" /> 800<br />\
    <img src="styles/legend/BaildonCofELocalPupilPostcodes_3_2.png" /> <br />' });
var format_Name_HoyleCourtPrimarySchool_4 = new ol.format.GeoJSON();
var features_Name_HoyleCourtPrimarySchool_4 = format_Name_HoyleCourtPrimarySchool_4.readFeatures(json_Name_HoyleCourtPrimarySchool_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Name_HoyleCourtPrimarySchool_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Name_HoyleCourtPrimarySchool_4.addFeatures(features_Name_HoyleCourtPrimarySchool_4);
var lyr_Name_HoyleCourtPrimarySchool_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Name_HoyleCourtPrimarySchool_4, 
                style: style_Name_HoyleCourtPrimarySchool_4,
                popuplayertitle: 'Name_Hoyle Court Primary School',
                interactive: true,
                title: '<img src="styles/legend/Name_HoyleCourtPrimarySchool_4.png" /> Name_Hoyle Court Primary School'
            });
var format_HoyleCourtIsochrone_5 = new ol.format.GeoJSON();
var features_HoyleCourtIsochrone_5 = format_HoyleCourtIsochrone_5.readFeatures(json_HoyleCourtIsochrone_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HoyleCourtIsochrone_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HoyleCourtIsochrone_5.addFeatures(features_HoyleCourtIsochrone_5);
var lyr_HoyleCourtIsochrone_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HoyleCourtIsochrone_5, 
                style: style_HoyleCourtIsochrone_5,
                popuplayertitle: 'Hoyle Court Isochrone',
                interactive: true,
    title: 'Hoyle Court Isochrone<br />\
    <img src="styles/legend/HoyleCourtIsochrone_5_0.png" /> 400 m<br />\
    <img src="styles/legend/HoyleCourtIsochrone_5_1.png" /> 800 m<br />' });
var format_HoyleCourtLocalPupilPostcodes_6 = new ol.format.GeoJSON();
var features_HoyleCourtLocalPupilPostcodes_6 = format_HoyleCourtLocalPupilPostcodes_6.readFeatures(json_HoyleCourtLocalPupilPostcodes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HoyleCourtLocalPupilPostcodes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HoyleCourtLocalPupilPostcodes_6.addFeatures(features_HoyleCourtLocalPupilPostcodes_6);
var lyr_HoyleCourtLocalPupilPostcodes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HoyleCourtLocalPupilPostcodes_6, 
                style: style_HoyleCourtLocalPupilPostcodes_6,
                popuplayertitle: 'Hoyle Court Local Pupil Postcodes',
                interactive: false,
    title: 'Hoyle Court Local Pupil Postcodes<br />\
    <img src="styles/legend/HoyleCourtLocalPupilPostcodes_6_0.png" /> 400<br />\
    <img src="styles/legend/HoyleCourtLocalPupilPostcodes_6_1.png" /> 800<br />\
    <img src="styles/legend/HoyleCourtLocalPupilPostcodes_6_2.png" /> <br />' });
var format_Name_SandalPrimarySchool_7 = new ol.format.GeoJSON();
var features_Name_SandalPrimarySchool_7 = format_Name_SandalPrimarySchool_7.readFeatures(json_Name_SandalPrimarySchool_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Name_SandalPrimarySchool_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Name_SandalPrimarySchool_7.addFeatures(features_Name_SandalPrimarySchool_7);
var lyr_Name_SandalPrimarySchool_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Name_SandalPrimarySchool_7, 
                style: style_Name_SandalPrimarySchool_7,
                popuplayertitle: 'Name_Sandal Primary School',
                interactive: true,
                title: '<img src="styles/legend/Name_SandalPrimarySchool_7.png" /> Name_Sandal Primary School'
            });
var format_SandalIsochrone_8 = new ol.format.GeoJSON();
var features_SandalIsochrone_8 = format_SandalIsochrone_8.readFeatures(json_SandalIsochrone_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandalIsochrone_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandalIsochrone_8.addFeatures(features_SandalIsochrone_8);
var lyr_SandalIsochrone_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandalIsochrone_8, 
                style: style_SandalIsochrone_8,
                popuplayertitle: 'Sandal Isochrone',
                interactive: true,
    title: 'Sandal Isochrone<br />\
    <img src="styles/legend/SandalIsochrone_8_0.png" /> 400 m<br />\
    <img src="styles/legend/SandalIsochrone_8_1.png" /> 800 m<br />' });
var format_SandalLocalPupilPostcodes_9 = new ol.format.GeoJSON();
var features_SandalLocalPupilPostcodes_9 = format_SandalLocalPupilPostcodes_9.readFeatures(json_SandalLocalPupilPostcodes_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandalLocalPupilPostcodes_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandalLocalPupilPostcodes_9.addFeatures(features_SandalLocalPupilPostcodes_9);
var lyr_SandalLocalPupilPostcodes_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandalLocalPupilPostcodes_9, 
                style: style_SandalLocalPupilPostcodes_9,
                popuplayertitle: 'Sandal Local Pupil Postcodes',
                interactive: false,
    title: 'Sandal Local Pupil Postcodes<br />\
    <img src="styles/legend/SandalLocalPupilPostcodes_9_0.png" /> 400<br />\
    <img src="styles/legend/SandalLocalPupilPostcodes_9_1.png" /> 800<br />\
    <img src="styles/legend/SandalLocalPupilPostcodes_9_2.png" /> <br />' });
var format_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10 = new ol.format.GeoJSON();
var features_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10 = format_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.readFeatures(json_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.addFeatures(features_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10);
var lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10, 
                style: style_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10,
                popuplayertitle: 'Bradford Child Casualty Accident Data — bradford_child_casualty_accident_data',
                interactive: true,
    title: 'Bradford Child Casualty Accident Data — bradford_child_casualty_accident_data<br />\
    <img src="styles/legend/BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10_0.png" /> Fatal<br />\
    <img src="styles/legend/BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10_1.png" /> Serious<br />\
    <img src="styles/legend/BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10_2.png" /> Slight<br />' });
var group_SandalPrimarySchool = new ol.layer.Group({
                                layers: [lyr_Name_SandalPrimarySchool_7,lyr_SandalIsochrone_8,lyr_SandalLocalPupilPostcodes_9,],
                                fold: 'close',
                                title: 'Sandal Primary School'});
var group_HoyleCourtPrimarySchool = new ol.layer.Group({
                                layers: [lyr_Name_HoyleCourtPrimarySchool_4,lyr_HoyleCourtIsochrone_5,lyr_HoyleCourtLocalPupilPostcodes_6,],
                                fold: 'close',
                                title: 'Hoyle Court Primary School'});
var group_BaildonCofEPrimarySchool = new ol.layer.Group({
                                layers: [lyr_Name_BaildonCofEPrimarySchool_1,lyr_BaildonCofEIsochrone_2,lyr_BaildonCofELocalPupilPostcodes_3,],
                                fold: 'close',
                                title: 'Baildon CofE Primary School'});

lyr_CartoLightAll_0.setVisible(true);lyr_Name_BaildonCofEPrimarySchool_1.setVisible(true);lyr_BaildonCofEIsochrone_2.setVisible(true);lyr_BaildonCofELocalPupilPostcodes_3.setVisible(true);lyr_Name_HoyleCourtPrimarySchool_4.setVisible(true);lyr_HoyleCourtIsochrone_5.setVisible(true);lyr_HoyleCourtLocalPupilPostcodes_6.setVisible(true);lyr_Name_SandalPrimarySchool_7.setVisible(true);lyr_SandalIsochrone_8.setVisible(true);lyr_SandalLocalPupilPostcodes_9.setVisible(true);lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.setVisible(true);
var layersList = [lyr_CartoLightAll_0,group_BaildonCofEPrimarySchool,group_HoyleCourtPrimarySchool,group_SandalPrimarySchool,lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10];
lyr_Name_BaildonCofEPrimarySchool_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'PhaseOfEdu': 'PhaseOfEdu', 'ReligiousC': 'ReligiousC', 'Admissions': 'Admissions', 'SchoolCapa': 'SchoolCapa', 'NumberOfPu': 'NumberOfPu', 'OfstedRati': 'OfstedRati', 'LA': 'LA', 'Postcode': 'Postcode', 'Easting': 'Easting', 'Northing': 'Northing', 'UPRN': 'UPRN', 'UKPRN': 'UKPRN', 'COREID': 'COREID', 'layer': 'layer', 'path': 'path', });
lyr_BaildonCofEIsochrone_2.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_METERS': 'AA_METERS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_BaildonCofELocalPupilPostcodes_3.set('fieldAliases', {'fid': 'fid', 'School Nam': 'School Nam', 'Phase': 'Phase', 'Home PostC': 'Home PostC', 'School Pos': 'School Pos', 'Postcode': 'Postcode', 'Descriptio': 'Descriptio', 'Grid Refer': 'Grid Refer', 'X (easting': 'X (easting', 'Y (northin': 'Y (northin', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'AA_METERS_min': 'AA_METERS_min', });
lyr_Name_HoyleCourtPrimarySchool_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'PhaseOfEdu': 'PhaseOfEdu', 'ReligiousC': 'ReligiousC', 'Admissions': 'Admissions', 'SchoolCapa': 'SchoolCapa', 'NumberOfPu': 'NumberOfPu', 'OfstedRati': 'OfstedRati', 'LA': 'LA', 'Postcode': 'Postcode', 'Easting': 'Easting', 'Northing': 'Northing', 'UPRN': 'UPRN', 'UKPRN': 'UKPRN', 'COREID': 'COREID', 'layer': 'layer', 'path': 'path', });
lyr_HoyleCourtIsochrone_5.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_METERS': 'AA_METERS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_HoyleCourtLocalPupilPostcodes_6.set('fieldAliases', {'fid': 'fid', 'School Nam': 'School Nam', 'Phase': 'Phase', 'Home PostC': 'Home PostC', 'School Pos': 'School Pos', 'Postcode': 'Postcode', 'Descriptio': 'Descriptio', 'Grid Refer': 'Grid Refer', 'X (easting': 'X (easting', 'Y (northin': 'Y (northin', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'AA_METERS_min': 'AA_METERS_min', });
lyr_Name_SandalPrimarySchool_7.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'PhaseOfEdu': 'PhaseOfEdu', 'ReligiousC': 'ReligiousC', 'Admissions': 'Admissions', 'SchoolCapa': 'SchoolCapa', 'NumberOfPu': 'NumberOfPu', 'OfstedRati': 'OfstedRati', 'LA': 'LA', 'Postcode': 'Postcode', 'Easting': 'Easting', 'Northing': 'Northing', 'UPRN': 'UPRN', 'UKPRN': 'UKPRN', 'COREID': 'COREID', 'layer': 'layer', 'path': 'path', });
lyr_SandalIsochrone_8.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_METERS': 'AA_METERS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_SandalLocalPupilPostcodes_9.set('fieldAliases', {'fid': 'fid', 'School Nam': 'School Nam', 'Phase': 'Phase', 'Home PostC': 'Home PostC', 'School Pos': 'School Pos', 'Postcode': 'Postcode', 'Descriptio': 'Descriptio', 'Grid Refer': 'Grid Refer', 'X (easting': 'X (easting', 'Y (northin': 'Y (northin', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'AA_METERS_min': 'AA_METERS_min', });
lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.set('fieldAliases', {'fid': 'fid', 'collision_index': 'collision_index', 'collision_year': 'collision_year', 'collision_ref_no': 'collision_ref_no', 'longitude': 'longitude', 'latitude': 'latitude', 'local_authority_ons_district_text': 'local_authority_ons_district_text', 'collision_severity_text': 'collision_severity_text', 'number_of_vehicles': 'number_of_vehicles', 'number_of_casualties': 'number_of_casualties', 'date': 'date', 'day_of_week_text': 'day_of_week_text', 'time': 'time', 'speed_limit': 'speed_limit', 'pedestrian_crossing_human_control_historic_text': 'pedestrian_crossing_human_control_historic_text', 'pedestrian_crossing_physical_facilities_historic_text': 'pedestrian_crossing_physical_facilities_historic_text', 'pedestrian_crossing_text': 'pedestrian_crossing_text', 'light_conditions_text': 'light_conditions_text', 'weather_conditions_text': 'weather_conditions_text', 'road_surface_conditions_text': 'road_surface_conditions_text', 'special_conditions_at_site_text': 'special_conditions_at_site_text', 'carriageway_hazards_historic_text': 'carriageway_hazards_historic_text', 'carriageway_hazards_text': 'carriageway_hazards_text', 'urban_or_rural_area_text': 'urban_or_rural_area_text', 'casualty_class_text': 'casualty_class_text', 'sex_of_casualty_text': 'sex_of_casualty_text', 'age_of_casualty': 'age_of_casualty', 'casualty_severity_text': 'casualty_severity_text', 'pedestrian_location_text': 'pedestrian_location_text', 'pedestrian_movement_text': 'pedestrian_movement_text', 'car_passenger_text': 'car_passenger_text', 'bus_or_coach_passenger_text': 'bus_or_coach_passenger_text', 'casualty_type_text': 'casualty_type_text', 'casualty_distance_banding_text': 'casualty_distance_banding_text', });
lyr_Name_BaildonCofEPrimarySchool_1.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'PhaseOfEdu': 'TextEdit', 'ReligiousC': 'TextEdit', 'Admissions': 'TextEdit', 'SchoolCapa': 'TextEdit', 'NumberOfPu': 'TextEdit', 'OfstedRati': 'TextEdit', 'LA': 'TextEdit', 'Postcode': 'TextEdit', 'Easting': 'TextEdit', 'Northing': 'TextEdit', 'UPRN': 'TextEdit', 'UKPRN': 'TextEdit', 'COREID': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_BaildonCofEIsochrone_2.set('fieldImages', {'fid': '', 'Name': '', 'CENTER_LON': '', 'CENTER_LAT': '', 'AA_METERS': '', 'AA_MODE': '', 'TOTAL_POP': '', });
lyr_BaildonCofELocalPupilPostcodes_3.set('fieldImages', {'fid': 'TextEdit', 'School Nam': 'TextEdit', 'Phase': 'TextEdit', 'Home PostC': 'TextEdit', 'School Pos': 'TextEdit', 'Postcode': 'TextEdit', 'Descriptio': 'TextEdit', 'Grid Refer': 'TextEdit', 'X (easting': 'TextEdit', 'Y (northin': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'AA_METERS_min': 'TextEdit', });
lyr_Name_HoyleCourtPrimarySchool_4.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'PhaseOfEdu': 'TextEdit', 'ReligiousC': 'TextEdit', 'Admissions': 'TextEdit', 'SchoolCapa': 'TextEdit', 'NumberOfPu': 'TextEdit', 'OfstedRati': 'TextEdit', 'LA': 'TextEdit', 'Postcode': 'TextEdit', 'Easting': 'TextEdit', 'Northing': 'TextEdit', 'UPRN': 'TextEdit', 'UKPRN': 'TextEdit', 'COREID': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_HoyleCourtIsochrone_5.set('fieldImages', {'fid': '', 'Name': '', 'CENTER_LON': '', 'CENTER_LAT': '', 'AA_METERS': '', 'AA_MODE': '', 'TOTAL_POP': '', });
lyr_HoyleCourtLocalPupilPostcodes_6.set('fieldImages', {'fid': 'TextEdit', 'School Nam': 'TextEdit', 'Phase': 'TextEdit', 'Home PostC': 'TextEdit', 'School Pos': 'TextEdit', 'Postcode': 'TextEdit', 'Descriptio': 'TextEdit', 'Grid Refer': 'TextEdit', 'X (easting': 'TextEdit', 'Y (northin': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'AA_METERS_min': 'TextEdit', });
lyr_Name_SandalPrimarySchool_7.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'PhaseOfEdu': 'TextEdit', 'ReligiousC': 'TextEdit', 'Admissions': 'TextEdit', 'SchoolCapa': 'TextEdit', 'NumberOfPu': 'TextEdit', 'OfstedRati': 'TextEdit', 'LA': 'TextEdit', 'Postcode': 'TextEdit', 'Easting': 'TextEdit', 'Northing': 'TextEdit', 'UPRN': 'TextEdit', 'UKPRN': 'TextEdit', 'COREID': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_SandalIsochrone_8.set('fieldImages', {'fid': '', 'Name': '', 'CENTER_LON': '', 'CENTER_LAT': '', 'AA_METERS': '', 'AA_MODE': '', 'TOTAL_POP': '', });
lyr_SandalLocalPupilPostcodes_9.set('fieldImages', {'fid': 'TextEdit', 'School Nam': 'TextEdit', 'Phase': 'TextEdit', 'Home PostC': 'TextEdit', 'School Pos': 'TextEdit', 'Postcode': 'TextEdit', 'Descriptio': 'TextEdit', 'Grid Refer': 'TextEdit', 'X (easting': 'TextEdit', 'Y (northin': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'AA_METERS_min': 'TextEdit', });
lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.set('fieldImages', {'fid': 'TextEdit', 'collision_index': 'TextEdit', 'collision_year': 'Range', 'collision_ref_no': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'local_authority_ons_district_text': 'TextEdit', 'collision_severity_text': 'TextEdit', 'number_of_vehicles': 'Range', 'number_of_casualties': 'Range', 'date': 'TextEdit', 'day_of_week_text': 'TextEdit', 'time': 'TextEdit', 'speed_limit': 'Range', 'pedestrian_crossing_human_control_historic_text': 'TextEdit', 'pedestrian_crossing_physical_facilities_historic_text': 'TextEdit', 'pedestrian_crossing_text': 'TextEdit', 'light_conditions_text': 'TextEdit', 'weather_conditions_text': 'TextEdit', 'road_surface_conditions_text': 'TextEdit', 'special_conditions_at_site_text': 'TextEdit', 'carriageway_hazards_historic_text': 'TextEdit', 'carriageway_hazards_text': 'TextEdit', 'urban_or_rural_area_text': 'TextEdit', 'casualty_class_text': 'TextEdit', 'sex_of_casualty_text': 'TextEdit', 'age_of_casualty': 'Range', 'casualty_severity_text': 'TextEdit', 'pedestrian_location_text': 'TextEdit', 'pedestrian_movement_text': 'TextEdit', 'car_passenger_text': 'TextEdit', 'bus_or_coach_passenger_text': 'TextEdit', 'casualty_type_text': 'TextEdit', 'casualty_distance_banding_text': 'TextEdit', });
lyr_Name_BaildonCofEPrimarySchool_1.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'PhaseOfEdu': 'no label', 'ReligiousC': 'no label', 'Admissions': 'no label', 'SchoolCapa': 'no label', 'NumberOfPu': 'no label', 'OfstedRati': 'no label', 'LA': 'no label', 'Postcode': 'no label', 'Easting': 'no label', 'Northing': 'no label', 'UPRN': 'no label', 'UKPRN': 'no label', 'COREID': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_BaildonCofEIsochrone_2.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_METERS': 'no label', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_BaildonCofELocalPupilPostcodes_3.set('fieldLabels', {'fid': 'no label', 'School Nam': 'no label', 'Phase': 'no label', 'Home PostC': 'no label', 'School Pos': 'no label', 'Postcode': 'no label', 'Descriptio': 'no label', 'Grid Refer': 'no label', 'X (easting': 'no label', 'Y (northin': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'AA_METERS_min': 'no label', });
lyr_Name_HoyleCourtPrimarySchool_4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'PhaseOfEdu': 'no label', 'ReligiousC': 'no label', 'Admissions': 'no label', 'SchoolCapa': 'no label', 'NumberOfPu': 'no label', 'OfstedRati': 'no label', 'LA': 'no label', 'Postcode': 'no label', 'Easting': 'no label', 'Northing': 'no label', 'UPRN': 'no label', 'UKPRN': 'no label', 'COREID': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_HoyleCourtIsochrone_5.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_METERS': 'no label', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_HoyleCourtLocalPupilPostcodes_6.set('fieldLabels', {'fid': 'no label', 'School Nam': 'no label', 'Phase': 'no label', 'Home PostC': 'no label', 'School Pos': 'no label', 'Postcode': 'no label', 'Descriptio': 'no label', 'Grid Refer': 'no label', 'X (easting': 'no label', 'Y (northin': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'AA_METERS_min': 'no label', });
lyr_Name_SandalPrimarySchool_7.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'PhaseOfEdu': 'no label', 'ReligiousC': 'no label', 'Admissions': 'no label', 'SchoolCapa': 'no label', 'NumberOfPu': 'no label', 'OfstedRati': 'no label', 'LA': 'no label', 'Postcode': 'no label', 'Easting': 'no label', 'Northing': 'no label', 'UPRN': 'no label', 'UKPRN': 'no label', 'COREID': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_SandalIsochrone_8.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_METERS': 'no label', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_SandalLocalPupilPostcodes_9.set('fieldLabels', {'fid': 'no label', 'School Nam': 'no label', 'Phase': 'no label', 'Home PostC': 'no label', 'School Pos': 'no label', 'Postcode': 'no label', 'Descriptio': 'no label', 'Grid Refer': 'no label', 'X (easting': 'no label', 'Y (northin': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'AA_METERS_min': 'no label', });
lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.set('fieldLabels', {'fid': 'no label', 'collision_index': 'no label', 'collision_year': 'no label', 'collision_ref_no': 'no label', 'longitude': 'no label', 'latitude': 'no label', 'local_authority_ons_district_text': 'no label', 'collision_severity_text': 'no label', 'number_of_vehicles': 'no label', 'number_of_casualties': 'no label', 'date': 'no label', 'day_of_week_text': 'no label', 'time': 'no label', 'speed_limit': 'no label', 'pedestrian_crossing_human_control_historic_text': 'no label', 'pedestrian_crossing_physical_facilities_historic_text': 'no label', 'pedestrian_crossing_text': 'no label', 'light_conditions_text': 'no label', 'weather_conditions_text': 'no label', 'road_surface_conditions_text': 'no label', 'special_conditions_at_site_text': 'no label', 'carriageway_hazards_historic_text': 'no label', 'carriageway_hazards_text': 'no label', 'urban_or_rural_area_text': 'no label', 'casualty_class_text': 'no label', 'sex_of_casualty_text': 'no label', 'age_of_casualty': 'no label', 'casualty_severity_text': 'no label', 'pedestrian_location_text': 'no label', 'pedestrian_movement_text': 'no label', 'car_passenger_text': 'no label', 'bus_or_coach_passenger_text': 'no label', 'casualty_type_text': 'no label', 'casualty_distance_banding_text': 'no label', });
lyr_BradfordChildCasualtyAccidentDatabradford_child_casualty_accident_data_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});