export type Thermostat = {
    id: string;
    name: string;
    room: string;
    temperature: number;
    targetTemperature: number;
    heating: boolean;
    online: boolean;
};