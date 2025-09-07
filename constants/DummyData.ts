import type { Alert, NewsItem, HazardZone } from './Types';

export const dummyAlerts: Alert[] = [
  {
    id: '1',
    title: 'High Tide Warning',
    description: 'Extremely high tide expected along Chennai coastline. Avoid coastal areas between 6 PM - 10 PM today.',
    severity: 'high',
    timestamp: new Date('2025-09-06T14:30:00'),
    location: {
      latitude: 13.0827,
      longitude: 80.2707,
      address: 'Chennai, Tamil Nadu'
    },
    isActive: true
  },
  {
    id: '2',
    title: 'Strong Currents Alert',
    description: 'Dangerous rip currents reported near Visakhapatnam beach. Swimming not advised.',
    severity: 'medium',
    timestamp: new Date('2025-09-06T12:15:00'),
    location: {
      latitude: 17.6868,
      longitude: 83.2185,
      address: 'Visakhapatnam, Andhra Pradesh'
    },
    isActive: true
  },
  {
    id: '3',
    title: 'Cyclone Watch',
    description: 'Tropical cyclone developing in Bay of Bengal. Expected to intensify over next 48 hours.',
    severity: 'high',
    timestamp: new Date('2025-09-06T10:00:00'),
    location: {
      latitude: 15.2993,
      longitude: 74.1240,
      address: 'Bay of Bengal'
    },
    isActive: true
  }
];

export const dummyNews: NewsItem[] = [
  {
    id: '1',
    title: 'IMD Issues Cyclone Alert for Eastern Coast',
    content: 'The India Meteorological Department has issued a cyclone alert for the eastern coastline. Fishermen are advised not to venture into the sea for the next 48 hours.',
    publishedAt: new Date('2025-09-06T09:00:00'),
    source: 'India Meteorological Department',
    url: 'https://imd.gov.in'
  },
  {
    id: '2',
    title: 'Coastal Safety Guidelines Updated',
    content: 'The National Disaster Management Authority has released updated safety guidelines for coastal residents.',
    publishedAt: new Date('2025-09-05T16:30:00'),
    source: 'NDMA',
    url: 'https://ndma.gov.in'
  },
  {
    id: '3',
    title: 'Marine Pollution Control Measures',
    content: 'New measures implemented to control marine pollution along the eastern coast.',
    publishedAt: new Date('2025-09-04T14:20:00'),
    source: 'Ministry of Environment',
    url: 'https://moef.gov.in'
  }
];

export const dummyHazardZones: HazardZone[] = [
  {
    id: '1',
    name: 'Chennai Marina Beach',
    description: 'High tide and strong currents area',
    location: {
      latitude: 13.0500,
      longitude: 80.2824
    },
    radius: 2000,
    severity: 'high',
    isActive: true
  },
  {
    id: '2',
    name: 'Visakhapatnam Port Area',
    description: 'Industrial discharge and ship traffic zone',
    location: {
      latitude: 17.6868,
      longitude: 83.2185
    },
    radius: 1500,
    severity: 'medium',
    isActive: true
  },
  {
    id: '3',
    name: 'Puri Beach Sector',
    description: 'Cyclone prone area with seasonal restrictions',
    location: {
      latitude: 19.8135,
      longitude: 85.8312
    },
    radius: 3000,
    severity: 'medium',
    isActive: true
  },
  {
    id: '4',
    name: 'Kanyakumari Confluence',
    description: 'Three seas meeting point - unpredictable currents',
    location: {
      latitude: 8.0883,
      longitude: 77.5385
    },
    radius: 2500,
    severity: 'high',
    isActive: true
  }
];