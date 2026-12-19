export interface ISelectedSite {
  country: string;
  area: string;
  site: string;
  hazard: string;
  scenario: string;
}

export interface IMap {
  name: string;
  coordinates: [number, number]
}

export interface ISiteInformation {
  country: string;
  site: string;
  natural_environment: string;
  historical_periods: string;
  type_of_monument: string;
  site_description: string;
  image: string,
  map: IMap
}

export interface IHazardInformation {
  site: string;
  hazard: string;
  hazard_information: string;
}

export interface ICriticalPoints {
  site: string
  point: string
  X_EGSA87_m: number
  Y_EGSA87_m: number
  latitude_WGS84: number
  longitude_WGS84: number
  still_water_depth_m: number
  distance_to_shore_m: number
}