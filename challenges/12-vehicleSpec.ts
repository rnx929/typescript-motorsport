//Vehicle specification directory

class Vehicle {
    public readonly manufacturer: string;
    public readonly model: string;
    public year: number;
    public engineConfig: string;
    public engineCC: number;

    //vehicle constructor
    constructor(manufacturer: string, model: string, year: number, engineConfig: string, engineCC: number) {
        this.manufacturer = manufacturer;
        this.model = model;
        this.year = year;
        this.engineConfig = engineConfig;
        this.engineCC = engineCC;
    }

    //Vehicle info
    public getVehicleInfo(): string {
        return `${this.manufacturer} | ${this.model} | ${this.year} | ${this.engineConfig} | ${this.engineCC}`;
    };
};

//Vehicle spec object
const vehicle1 = new Vehicle(
    "BMW",
    "M6 GT3",
    2016,
    "Flat-plane V8 Twin-turbo",
    4000
);

const vehicle2 = new Vehicle(
    "Ford",
    "Ford GT Mk4 GTE",
    2015,
    "V6 Twin-turbo",
    3500
);

const vehicle3 = new Vehicle(
    "Porsche",
    "911 RSR GTE",
    2016,
    "Flat 6 Naturally-aspirated",
    4200
);

console.log(vehicle1.getVehicleInfo());
console.log(vehicle2.getVehicleInfo());
console.log(vehicle3.getVehicleInfo());