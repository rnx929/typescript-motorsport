//Race Informational (Applying type alias, object type)

//Initialize Racer's object type alias
export type Racer = {
    id: number,
    team: string,
    carNumber: number,
    championshipPoint: number;
};

//Build Racer Object type Alias
const gradeBronze: Racer = {
    id: 1441,
    team: "Penske Motorsport",
    carNumber: 77,
    championshipPoint: 131
};

const gradeSilver: Racer = {
    id: 5544,
    team: "Manthey Racing",
    carNumber: 21,
    championshipPoint: 155
};

const gradeGold: Racer = {
    id: 0o377,
    team: "Team WRT",
    carNumber: 33,
    championshipPoint: 188
};

//Initialize grade's union type alias
type RacerGrade = "gold" | "silver" | "bronze";

//Build Function to call the object
export function racerRetrieve(grade: RacerGrade): Racer {
    if (grade === "gold") {
        return gradeGold;
    }
    if (grade === "silver") {
        return gradeSilver;
    }
    if (grade === "bronze") {
        return gradeBronze;
    }
    throw new Error("The grade isn't available");
}

console.log("Choose driver grade either gold, silver, or bronze!")

let retrievedData = racerRetrieve("gold");
//update Racer garde
retrievedData = racerRetrieve("bronze");
console.log(retrievedData);