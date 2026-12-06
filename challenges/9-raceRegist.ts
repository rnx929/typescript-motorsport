// Racer objects
type Racer = {
    id: number,
    name: string,
    team: string,
    car: string,
};

// Array Racer Data
const racerData: Racer[] = [

];

// Function to Validate Race Registration
export function registerRacer(racerRegist: Racer): string {
    // validation for Duplication ID in Array
    const isDuplication = racerData.some((racer) => racer.id === racerRegist.id);
    if (isDuplication) {
        return `Racer ID ${racerRegist.id} is already signed.`;
    };

    // check if array reach max entry list
    if (racerData.length >= 20) {
        throw new Error("Maximum Registration 20 Racers");
    }
    racerData.push(racerRegist);

    return "Racer Registration is Sucessfull. You're Now Added to Racers Line-up";
};

const racer1: Racer = {
    id: 110,
    name: "Hartley",
    team: "Toyota",
    car: "Toyota TS-030",
};

const checkRacer = registerRacer(racer1);
console.log(checkRacer);