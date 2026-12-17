// site.models.ts
export interface Site {
  id: string;
  name: string;
}

export interface MonitoringPoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}