// Applying union types, type aliases

//Type aliases for session
type RaceSessionStatus = "scheduled" | "running" | "completed" | "canceled";

//function
export function getSessionMessage(raceSession: RaceSessionStatus): string {
    if (raceSession === "scheduled") {
        return "Session is scheduled";
    } else if (raceSession === "running") {
        return "Session is currently running";
    } else if (raceSession === "completed") {
        return "Session has been completed";
    } else {
        return "Session has been canceled";
    }
}

let raceMessageCondition = getSessionMessage("running");
//Update condition
raceMessageCondition = getSessionMessage("scheduled");
console.log(raceMessageCondition);

