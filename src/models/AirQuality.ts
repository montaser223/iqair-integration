import { Schema, model, Document } from 'mongoose';

interface IAirQuality extends Document {
  city: string;
  timestamp?: Date;
  pollution: {
    ts: string;
    aqius: number;
    mainus: string;
    aqicn: number;
    maincn: string;
  };
  weather: {
    ts: string;
    tp: number;
    pr: number;
    hu: number;
    ws: number;
    wd: number;
    ic: string;
  };
}

const AirQualitySchema = new Schema({
  city: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  pollution: {
    ts: { type: String, required: true },
    aqius: { type: Number, required: true },
    mainus: { type: String, required: true },
    aqicn: { type: Number, required: true },
    maincn: { type: String, required: true },
  },
  weather: {
    ts: { type: String, required: true },
    tp: { type: Number, required: true },
    pr: { type: Number, required: true },
    hu: { type: Number, required: true },
    ws: { type: Number, required: true },
    wd: { type: Number, required: true },
    ic: { type: String, required: true },
  },
});

const AirQuality = model<IAirQuality>('AirQuality', AirQualitySchema);

export { AirQuality, IAirQuality };
