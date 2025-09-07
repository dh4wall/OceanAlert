import { StyleSheet, ScrollView, Alert, RefreshControl } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { HazardMapView } from '@/components/MapView';
import { AlertCard } from '@/components/AlertCard';
import { dummyAlerts, dummyNews, dummyHazardZones } from '@/constants/DummyData';
import type { Alert as AlertType, NewsItem, HazardZone } from '@/constants/Types';

export default function HomeScreen() {
  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [hazardZones, setHazardZones] = useState<HazardZone[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setAlerts(dummyAlerts);
      setNews(dummyNews);
      setHazardZones(dummyHazardZones);
    } catch (error) {
      Alert.alert('Error', 'Failed to load data');
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <ThemedView style={styles.header}>
          <ThemedText type="title">Ocean Hazard Monitor</ThemedText>
          <ThemedText type="subtitle">Eastern Coast of India</ThemedText>
        </ThemedView>

        <ThemedView style={styles.mapContainer}>
          <HazardMapView 
            hazardZones={hazardZones}
            style={styles.map}
          />
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Active Alerts
          </ThemedText>
          {alerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Latest News & Guidelines
          </ThemedText>
          {news.map((item) => (
            <ThemedView key={item.id} style={styles.newsItem}>
              <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
              <ThemedText style={styles.newsContent}>{item.content}</ThemedText>
              <ThemedText style={styles.newsDate}>
                {new Date(item.publishedAt).toLocaleDateString()}
              </ThemedText>
            </ThemedView>
          ))}
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  mapContainer: {
    height: 250,
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  newsItem: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  newsContent: {
    marginTop: 8,
    lineHeight: 20,
  },
  newsDate: {
    marginTop: 8,
    opacity: 0.7,
    fontSize: 12,
  },
});