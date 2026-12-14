export interface Site {
  site: string
  locations: Location[]
}

export interface Location {
  location: string
  areas: string[]
}

export interface SelectedSite {
  site: string;
  location: string;
  area: string;
}

export interface ICountry {
  country: string
  locations: IArea[]
}

export interface IArea {
  location: string
  areas: string[]
}

export interface ISite {
  country: string;
  location: string;
  area: string;
}