// Vehicle Spesification Validator

// Init Type Alias  For Spesification
type Vehicle = {
    make: string,
    model: string,
    year: number,
    engineCC: number
};

// Build Function to Validate Vehicle spesification
export function validateVehicle(spesifications: Vehicle): string {
    if (spesifications.model.trim() === "") {
        return "Vehicle Model Must be Filled";
    }

    if (spesifications.make.trim() === "") {
        return "Vehicle Make Must be Filled";
    }

    if (spesifications.year < 1970) {
        return "Year of Production is Not Valid";
    }

    if (spesifications.engineCC <= 0) {
        return "Engine Displacement Can't be Under 0";
    }
    return "Vehicle Spesification is Valid"
}

let vehicleValidated = validateVehicle({
    make: "Porsche",
    model: "997 RSR",
    year: 2007,
    engineCC: 1600
});
console.log(vehicleValidated);