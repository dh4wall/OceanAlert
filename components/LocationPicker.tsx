import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Platform } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as ExpoLocation from 'expo-location';
import type { Location } from '@/constants/Types';

interface Props {
  onLocationSelect: (location: Location) => void;
  selectedLocation: Location | null;
}

export function LocationPicker({ onLocationSelect, selectedLocation }: Props) {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [markerPosition, setMarkerPosition] = useState<Location | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const getCurrentLocation = async () => {
    setLoading(true);
    try {
      const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Permission to access location was denied');
        // Use default location for Eastern coast of India
        const defaultLocation: Location = {
          latitude: 13.0827,
          longitude: 80.2707,
        };
        setCurrentLocation(defaultLocation);
        setMarkerPosition(defaultLocation);
        onLocationSelect(defaultLocation);
        setLoading(false);
        return;
      }

      const location = await ExpoLocation.getCurrentPositionAsync({
        accuracy: ExpoLocation.Accuracy.Balanced,
      });
      const coords: Location = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      
      setCurrentLocation(coords);
      setMarkerPosition(coords);
      onLocationSelect(coords);
    } catch (error) {
      console.log('Location error:', error);
      // Use default location for Eastern coast of India
      const defaultLocation: Location = {
        latitude: 13.0827,
        longitude: 80.2707,
      };
      setCurrentLocation(defaultLocation);
      setMarkerPosition(defaultLocation);
      onLocationSelect(defaultLocation);
      Alert.alert('Location Error', 'Using default location. You can adjust it on the map.');
    } finally {
      setLoading(false);
    }
  };

  const handleMapPress = (event: any) => {
    const coordinate = event.nativeEvent.coordinate;
    setMarkerPosition(coordinate);
    onLocationSelect(coordinate);
  };

  const confirmLocation = () => {
    if (markerPosition) {
      onLocationSelect(markerPosition);
      setShowMap(false);
    }
  };

  const handleMapReady = () => {
    setMapReady(true);
  };

  const handleMapError = () => {
    Alert.alert('Map Error', 'Failed to load map. Please try again.');
    setShowMap(false);
  };

  if (showMap) {
    return (
      <ThemedView style={styles.mapContainer}>
        <ThemedView style={styles.mapHeader}>
          <ThemedText style={styles.mapInstructions}>
            📍 Tap anywhere on the map to select location
          </ThemedText>
          <ThemedText style={styles.mapSubtext}>
            You can also drag the marker to fine-tune position
          </ThemedText>
        </ThemedView>

        {!mapReady && (
          <ThemedView style={styles.mapLoadingOverlay}>
            <ActivityIndicator size="large" color="#007AFF" />
            <ThemedText style={styles.mapLoadingText}>Loading map...</ThemedText>
          </ThemedView>
        )}

        <MapView
          style={styles.map}
          initialRegion={{
            latitude: markerPosition?.latitude || currentLocation?.latitude || 13.0827,
            longitude: markerPosition?.longitude || currentLocation?.longitude || 80.2707,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          mapType="none" // Use none to enable custom tiles
          onPress={handleMapPress}
          onMapReady={handleMapReady}
          showsUserLocation={false}
          showsMyLocationButton={false}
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

          {markerPosition && (
            <Marker
              coordinate={markerPosition}
              title="Selected Location"
              description="Drag to adjust position"
              draggable={true}
              onDragEnd={(e) => {
                const coordinate = e.nativeEvent.coordinate;
                setMarkerPosition(coordinate);
                onLocationSelect(coordinate);
              }}
            >
              <ThemedView style={styles.customMarker}>
                <Ionicons name="location" size={24} color="#fff" />
              </ThemedView>
            </Marker>
          )}
        </MapView>

        {markerPosition && (
          <ThemedView style={styles.locationDisplay}>
            <ThemedText style={styles.locationDisplayText}>
              Selected: {markerPosition.latitude.toFixed(6)}, {markerPosition.longitude.toFixed(6)}
            </ThemedText>
          </ThemedView>
        )}

        <ThemedView style={styles.mapButtons}>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={() => setShowMap(false)}
          >
            <Ionicons name="close" size={18} color="#007AFF" />
            <ThemedText style={[styles.buttonText, styles.secondaryButtonText]}>
              Cancel
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={confirmLocation}
            disabled={!markerPosition}
          >
            <Ionicons name="checkmark" size={18} color="#fff" />
            <ThemedText style={styles.buttonText}>Confirm Location</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    );
  }

  return (
    <ThemedView>
      <TouchableOpacity
        style={[styles.button, styles.primaryButton, loading && styles.disabledButton]}
        onPress={getCurrentLocation}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color="#fff" size="small" />
            <ThemedText style={[styles.buttonText, { marginLeft: 8 }]}>Getting Location...</ThemedText>
          </>
        ) : (
          <>
            <Ionicons name="location-outline" size={18} color="#fff" />
            <ThemedText style={[styles.buttonText, { marginLeft: 8 }]}>Get Current Location</ThemedText>
          </>
        )}
      </TouchableOpacity>

      {selectedLocation && (
        <ThemedView style={styles.locationInfo}>
          <ThemedView style={styles.locationHeader}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <ThemedText style={styles.locationText}>Location Selected</ThemedText>
          </ThemedView>
          
          <ThemedView style={styles.coordinatesContainer}>
            <ThemedView style={styles.coordinateItem}>
              <ThemedText style={styles.coordinateLabel}>Latitude:</ThemedText>
              <ThemedText style={styles.coordinateValue}>
                {selectedLocation.latitude.toFixed(6)}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.coordinateItem}>
              <ThemedText style={styles.coordinateLabel}>Longitude:</ThemedText>
              <ThemedText style={styles.coordinateValue}>
                {selectedLocation.longitude.toFixed(6)}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton, { marginTop: 12 }]}
            onPress={() => {
              setMarkerPosition(selectedLocation);
              setShowMap(true);
            }}
          >
            <Ionicons name="map-outline" size={18} color="#007AFF" />
            <ThemedText style={[styles.buttonText, styles.secondaryButtonText, { marginLeft: 8 }]}>
              Adjust on Map
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  secondaryButtonText: {
    color: '#007AFF',
  },
  disabledButton: {
    backgroundColor: '#ccc',
    borderColor: '#ccc',
  },
  locationInfo: {
    marginTop: 16,
    padding: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.1)',
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  locationText: {
    fontWeight: '600',
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  coordinatesContainer: {
    backgroundColor: 'transparent',
  },
  coordinateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    backgroundColor: 'transparent',
  },
  coordinateLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  coordinateValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  mapContainer: {
    height: 400,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  mapHeader: {
    padding: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 122, 255, 0.2)',
  },
  mapInstructions: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  mapSubtext: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  mapLoadingOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    alignItems: 'center',
    zIndex: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    borderRadius: 12,
  },
  mapLoadingText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  map: {
    flex: 1,
  },
  customMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  locationDisplay: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 8,
    alignItems: 'center',
  },
  locationDisplayText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  mapButtons: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#f9f9f9',
  },
});