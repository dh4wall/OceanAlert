import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import MapView, { Marker, Circle, Region, UrlTile } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { HazardZone } from '@/constants/Types';
import { StyleProp, ViewStyle } from 'react-native';

interface Props {
  hazardZones: HazardZone[];
  style?: StyleProp<ViewStyle>;
  onMarkerPress?: (zone: HazardZone) => void;
}

const INITIAL_REGION: Region = {
  latitude: 15, // Center on Bay of Bengal (eastern coastline of India)
  longitude: 85,
  latitudeDelta: 15,
  longitudeDelta: 15,
};

export function HazardMapView({ hazardZones, style, onMarkerPress }: Props) {
  const [mapReady, setMapReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Show fallback after 3 seconds if map doesn't load
    const timer = setTimeout(() => {
      if (!mapReady) {
        setShowFallback(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [mapReady]);

  const handleMapReady = () => {
    console.log('Map is ready!');
    setMapReady(true);
  };

  const handleMapError = (error: any) => {
    console.log('Map error:', error);
    setShowFallback(true);
  };

  const retryMap = () => {
    setMapReady(false);
    setShowFallback(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#FF3B30';
      case 'medium': return '#FF9500';
      case 'low': return '#FFCC00';
      default: return '#007AFF';
    }
  };

  const getSeverityIcon = (severity: string): 'warning' | 'alert-circle' | 'information-circle' | 'location' => {
    switch (severity) {
      case 'high': return 'warning';
      case 'medium': return 'alert-circle';
      case 'low': return 'information-circle';
      default: return 'location';
    }
  };

  // Interactive Fallback Map Component
  const FallbackMap = () => (
    <View style={[styles.fallbackContainer, style]}>
      <LinearGradient colors={['#4A90E2', '#357ABD']} style={styles.fallbackGradient}>
        <View style={styles.fallbackHeader}>
          <Text style={styles.fallbackTitle}>Eastern Coast of India</Text>
          <Text style={styles.fallbackSubtitle}>Ocean Hazard Monitor</Text>
        </View>

        <View style={styles.mapControls}>
          <TouchableOpacity style={styles.controlButton} onPress={retryMap}>
            <Ionicons name="refresh" size={20} color="#fff" />
            <Text style={styles.controlText}>Retry Map</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hazardList}>
          <Text style={styles.hazardListTitle}>Active Hazard Zones ({hazardZones.length})</Text>
          {hazardZones.map((zone) => (
            <TouchableOpacity
              key={zone.id}
              style={styles.hazardItem}
              onPress={() => onMarkerPress?.(zone)}
              activeOpacity={0.7}
            >
              <View style={styles.hazardInfo}>
                <Ionicons
                  name={getSeverityIcon(zone.severity)}
                  size={24}
                  color={getSeverityColor(zone.severity)}
                />
                <View style={styles.hazardText}>
                  <Text style={styles.hazardName}>{zone.name}</Text>
                  <Text style={styles.hazardDescription} numberOfLines={2}>
                    {zone.description}
                  </Text>
                  <Text style={styles.hazardLocation}>
                    📍 {zone.location.latitude.toFixed(4)}, {zone.location.longitude.toFixed(4)}
                  </Text>
                  <Text style={styles.hazardRadius}>
                    🌊 {(zone.radius / 1000).toFixed(1)} km radius
                  </Text>
                </View>
                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(zone.severity) }]}>
                  <Text style={styles.severityText}>{zone.severity.toUpperCase()}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.fallbackFooter}>
          <TouchableOpacity style={styles.retryButton} onPress={retryMap}>
            <Ionicons name="map" size={20} color="#007AFF" />
            <Text style={styles.retryText}>Load Interactive Map</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );

  // Show fallback if map fails to load or takes too long
  if (showFallback) {
    return <FallbackMap />;
  }

  return (
    <View style={[styles.container, style]}>
      {!mapReady && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContent}>
            <Ionicons name="map" size={48} color="#007AFF" />
            <Text style={styles.loadingText}>Loading Ocean Map...</Text>
            <Text style={styles.loadingSubtext}>Using OpenStreetMap</Text>
          </View>
        </View>
      )}

      <MapView
        style={styles.map}
        initialRegion={INITIAL_REGION}
        showsUserLocation={false} // Disabled to avoid permission issues
        showsMyLocationButton={false} // Disabled to avoid permission issues
        mapType="none" // Important: set to none to use custom tiles
        loadingEnabled={true}
        loadingIndicatorColor="#007AFF"
        loadingBackgroundColor="#87CEEB"
        onMapReady={handleMapReady}
        moveOnMarkerPress={false}
        showsCompass={true}
        showsScale={true}
        rotateEnabled={true}
        scrollEnabled={true}
        zoomEnabled={true}
      >
        {/* OpenStreetMap Tiles */}
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          minimumZ={1}
          flipY={false}
          shouldReplaceMapContent={true}
        />
        
        {/* Alternative tile sources for better coverage */}
        {/* You can uncomment these for different map styles */}
        {/*
        <UrlTile
          urlTemplate="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maximumZ={19}
          minimumZ={1}
          flipY={false}
        />
        */}

        {hazardZones.map((zone) => (
          <React.Fragment key={zone.id}>
            <Marker
              coordinate={zone.location}
              title={zone.name}
              description={`${zone.description} - ${zone.severity.toUpperCase()} risk`}
              onPress={() => onMarkerPress?.(zone)}
            >
              <View style={[
                styles.customMarker,
                { backgroundColor: getSeverityColor(zone.severity) }
              ]}>
                <Ionicons
                  name={getSeverityIcon(zone.severity)}
                  size={16}
                  color="#fff"
                />
              </View>
            </Marker>
            <Circle
              center={zone.location}
              radius={zone.radius}
              fillColor={
                zone.severity === 'high'
                  ? 'rgba(255, 59, 48, 0.15)'
                  : zone.severity === 'medium'
                  ? 'rgba(255, 149, 0, 0.15)'
                  : 'rgba(255, 204, 0, 0.15)'
              }
              strokeColor={getSeverityColor(zone.severity)}
              strokeWidth={2}
            />
          </React.Fragment>
        ))}
      </MapView>

      {mapReady && (
        <View style={styles.mapOverlay}>
          <Text style={styles.overlayText}>
            🌊 {hazardZones.length} hazard zones • Live monitoring
          </Text>
        </View>
      )}

      {/* Map Legend */}
      {mapReady && (
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FF3B30' }]} />
            <Text style={styles.legendText}>High Risk</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FF9500' }]} />
            <Text style={styles.legendText}>Medium Risk</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FFCC00' }]} />
            <Text style={styles.legendText}>Low Risk</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(135, 206, 235, 0.9)', // Ocean blue background
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  loadingContent: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
  },
  loadingSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  customMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 12,
    borderRadius: 8,
  },
  overlayText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  legend: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
  },
  // Fallback styles
  fallbackContainer: {
    flex: 1,
  },
  fallbackGradient: {
    flex: 1,
    padding: 20,
  },
  fallbackHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  fallbackTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  fallbackSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  mapControls: {
    alignItems: 'center',
    marginBottom: 20,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  controlText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  hazardList: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 16,
  },
  hazardListTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  hazardItem: {
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hazardInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  hazardText: {
    flex: 1,
    marginLeft: 12,
  },
  hazardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  hazardDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
    lineHeight: 16,
  },
  hazardLocation: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  hazardRadius: {
    fontSize: 11,
    color: '#007AFF',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  severityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  fallbackFooter: {
    marginTop: 20,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  retryText: {
    color: '#007AFF',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});