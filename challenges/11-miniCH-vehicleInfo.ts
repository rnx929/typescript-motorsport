//Vehivle nformation

class Vehicle {
    public make: string;
    public model: string;
    public year: number;
    public engineCC: number;

    //Vehicle constructor
    constructor(make: string, model: string, year: number, engineCC: number) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.engineCC = engineCC;
    }

    //Vehicle information method
    public getVehicleInfo() {
        return `${this.make} | ${this.model} | ${this.year} | ${this.engineCC}`;
    }
};

//Make vehicle object
const vehicle1 = new Vehicle(
    "Porsche",
    "911 GT3R",
    2025,
    4200
);

console.log(vehicle1.getVehicleInfo());

