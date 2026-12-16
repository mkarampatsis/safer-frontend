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

