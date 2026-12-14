export interface ISaferDropDownMenu {
  _id: {
    $oid: string
  }
  level_1_country: string
  level_2_island: string
  level_3_site: string
  level_4_hazard: string
  level_5_scenario: string
  panel: string
  control: string
  option: string
  default: string
  shown_when: string
  description: string
  status: string
}