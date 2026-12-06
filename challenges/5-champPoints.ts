import type { Racer } from "./4-racerGrade";

//Championship Point Calculation

//Build Object Type Alias in Array
const racerData: Racer[] = [
    { id: 101, team: "Team WRT", carNumber: 70, championshipPoint: 120 },
    { id: 222, team: "The Heart of Racing", carNumber: 77, championshipPoint: 133 },
    { id: 188, team: "Manthey Racing", carNumber: 69, championshipPoint: 115 },
    { id: 224, team: "Jota Sport", carNumber: 17, championshipPoint: 200 },
    { id: 242, team: "AF Corse", carNumber: 88, championshipPoint: 177 }
]


//Function to sum all champ points
export function getTotalPoints(racerData: Racer[]): number {
    let sumDriverPoint = 0;

    for (const allPoints of racerData) {
        sumDriverPoint += allPoints.championshipPoint;
    }
    return sumDriverPoint;
}

let calculationResult = getTotalPoints(racerData);
console.log(calculationResult);


//Function to Calculate Average aLL Points
export function getAveragePoint(racerAvgPoint: Racer[]): number {
    let avgDriverPoints = 0;

    for (const allPoints of racerAvgPoint) {
        avgDriverPoints += allPoints.championshipPoint
    }

    return avgDriverPoints / racerAvgPoint.length
}

let resultAvg = getAveragePoint(racerData);
console.log(resultAvg);


//Function to Return The Highest Racer's Point
export function getTopScorer(topScore: Racer[]): number {
    let maxDriverPoint = 0;

    for (const allPoints of topScore) {
        if (allPoints.championshipPoint > maxDriverPoint) {
            maxDriverPoint = allPoints.championshipPoint;
        }
    }
    return maxDriverPoint;
}

let resultMaxPoints = getTopScorer(racerData);
console.log(resultMaxPoints);


//Function to return the lowest racer's point
export function getLowScorer(lowScore: Racer[]): number {
    //Array Data Validation
    const firstData = lowScore[0];
    if (!firstData) {
        throw new Error("No Data Available");
    }

    let lowDriverPoint = firstData.championshipPoint;

    for (const allPoints of lowScore) {
        if (allPoints.championshipPoint < lowDriverPoint) {
            lowDriverPoint = allPoints.championshipPoint;
        }
    }
    return lowDriverPoint;
}

let resultMinPoint = getLowScorer(racerData);
console.log(resultMinPoint);