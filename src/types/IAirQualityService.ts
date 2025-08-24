export interface IAirQualityService {
  getAirQuality(latitude: number, longitude: number): Promise<any>;
}
