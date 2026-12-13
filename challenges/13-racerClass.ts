// Racer class

class Racer {
    public id: number;
    public name: string;
    public team: string;
    private championshipPoints: number;

    //Racer constructor
    constructor(id: number, name: string, team: string, championshipPoints: number) {
        if (championshipPoints < 0) {
            throw new Error("Point can't be negative");
        };
        this.id = id;
        this.name = name;
        this.team = team;
        this.championshipPoints = championshipPoints;
    }

    //Added racer points method
    addPoints(point: number): void {
        //Value validation
        if (point < 0) {
            throw new Error("Input point can't be negative");
        };

        this.championshipPoints += point;
    }

    //Deduct racer point method
    deductPoint(point: number): void {
        //value validation
        if (point < 0) {
            throw new Error("Input point can't be negative");
        };

        //total value validation
        if (point > this.championshipPoints) {
            throw new Error("Championship point will be negative, plese input appropriate deduct point");
        };

        this.championshipPoints -= point;
    }

    //Racer summary method
    getRacerinfo(): string {
        return `${this.id} | ${this.name} | ${this.team} | ${this.championshipPoints}`;
    }
};

//Racer Object
const racer1 = new Racer(77, "Alec", "TF Sport", 51);
const racer2 = new Racer(21, "Graham", "Jota Sport", 34);
const racer3 = new Racer(33, "Jack", "United Autosport", 54);

//Dynamic points adjusted
racer1.addPoints(12);
racer1.addPoints(8);
try {
    racer2.deductPoint(14);
} catch (error) {
    console.log("Operation failed:", error);
};


try {
    racer2.deductPoint(22);
} catch (error) {
    console.log("Operation failed:", error);
};


try {
    racer3.deductPoint(55);
} catch (error) {
    console.log("Negative Point Not Allowed", error);
};

//Display racer info
console.log(racer1.getRacerinfo());
console.log(racer2.getRacerinfo());
console.log(racer3.getRacerinfo());