export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
  location?: Location;
  isActive: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  publishedAt: Date;
  source: string;
  url?: string;
}

export interface HazardZone {
  id: string;
  name: string;
  description: string;
  location: Location;
  radius: number;
  severity: 'low' | 'medium' | 'high';
  isActive: boolean;
}

export interface HazardReport {
  id: string;
  title: string;
  description: string;
  location: Location;
  images: string[];
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  status: 'pending' | 'verified' | 'resolved';
}