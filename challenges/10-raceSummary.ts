//Race Data Summary

// Object Type Racer Data
export type Racer = {
    racerName: string,
    team: string,
    car: string,
    lapTimes: number[]
};

//Racer Data 
const racerData: Racer[] = [
    {
        racerName: "Ben",
        team: "TF Sport",
        car: "Corvette C8 GT3",
        lapTimes: [73.3, 73.1, 73.0, 73.2, 73.0]
    },
    {
        racerName: "Wittmann",
        team: "Schafller",
        car: "BMW M4 GT3 EVO",
        lapTimes: [73.2, 72.9, 72.9, 73.1, 73.0]
    },
    {
        racerName: "Estre",
        team: "Manthey Racing",
        car: "Porsche 911 GT3R",
        lapTimes: [72.8, 72.9, 72.7, 73.0, 72.9]
    }
];

//Function to Find Total Lap of All RAcers
function totalLap(racerData: Racer[]): number {
    let raceSession = 0;

    for (const allLap of racerData) {
        raceSession += allLap.lapTimes.length;
    }
    return raceSession;
};

//Function to Find Fastest Lap From All Racers
function fastestLap(racerData: Racer[]): number {
    let fastestTime = Infinity;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            if (lap < fastestTime) {
                fastestTime = lap;
            }
        }
    }
    return fastestTime;
};

//Function to Find Slowest Lap Times
function slowestLap(racerData: Racer[]): number {
    let slowestTime = -Infinity;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            if (lap > slowestTime) {
                slowestTime = lap;
            }
        }
    }
    return slowestTime;
};

//Function to Calculate Average time Lap
function averageLapTime(racerData: Racer[]): number {
    let averageLap = 0;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            averageLap += lap;
        }
    }
    return averageLap / totalLap(racerData);
};

//Function to Add New Racer
function addNewRacer(newRacer: Racer): void {
    racerData.push(newRacer);
};

//Object Type for Race Summary
type RaceSummary = {
    totalLaps: number,
    slowestLaps: number,
    fastestLaps: number,
    averageLaps: number;
};

//Race Summary Function
function generateRaceSummary(racerData: Racer[]): RaceSummary {
    //Calling All Functions
    const totalRaceLap = totalLap(racerData);
    const slowest = slowestLap(racerData);
    const fastest = fastestLap(racerData);
    const average = averageLapTime(racerData);

    //Returning all Value from Functions
    return {
        totalLaps: totalRaceLap,
        slowestLaps: slowest,
        fastestLaps: fastest,
        averageLaps: average
    };
};

//Added New Racer
const newRacer1: Racer = {
    racerName: "Josh",
    team: "AF Corse",
    car: "Ferrari 296 GT3 Evo",
    lapTimes: [72.9, 73.0, 72.8, 72.9, 72.9]
};

addNewRacer(newRacer1);

//Generate All Racing Summary
const summary = generateRaceSummary(racerData);
console.log(summary);