import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import type { Alert } from '@/constants/Types';

interface Props {
  alert: Alert;
  onPress?: () => void;
}

export function AlertCard({ alert, onPress }: Props) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return '#FF3B30';
      case 'medium':
        return '#FF9500';
      case 'low':
        return '#FFCC00';
      default:
        return '#007AFF';
    }
  };

  const getSeverityBackground = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'rgba(255, 59, 48, 0.1)';
      case 'medium':
        return 'rgba(255, 149, 0, 0.1)';
      case 'low':
        return 'rgba(255, 204, 0, 0.1)';
      default:
        return 'rgba(0, 122, 255, 0.1)';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <ThemedView
        style={[
          styles.container,
          { backgroundColor: getSeverityBackground(alert.severity) }
        ]}
      >
        <ThemedView style={styles.header}>
          <ThemedView
            style={[
              styles.severityBadge,
              { backgroundColor: getSeverityColor(alert.severity) }
            ]}
          >
            <ThemedText style={styles.severityText}>
              {alert.severity.toUpperCase()}
            </ThemedText>
          </ThemedView>
          <ThemedText style={styles.timestamp}>
            {new Date(alert.timestamp).toLocaleString()}
          </ThemedText>
        </ThemedView>
        
        <ThemedText type="defaultSemiBold" style={styles.title}>
          {alert.title}
        </ThemedText>
        
        <ThemedText style={styles.description}>
          {alert.description}
        </ThemedText>
        
        {alert.location && (
          <ThemedText style={styles.location}>
            📍 {alert.location.address || 
            `${alert.location.latitude.toFixed(4)}, ${alert.location.longitude.toFixed(4)}`}
          </ThemedText>
        )}
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 10,
    opacity: 0.7,
  },
  title: {
    marginBottom: 8,
  },
  description: {
    lineHeight: 20,
    marginBottom: 8,
  },
  location: {
    fontSize: 12,
    opacity: 0.8,
  },
});