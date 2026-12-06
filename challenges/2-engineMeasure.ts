//Unction, return types, and aritmathic operation

//function without validator
export function calculateEngineCC(bore: number, stroke: number, cylinderCount: number): number {
    let calculateEngine: number = (Math.PI) / 4 * bore ** 2 * stroke * cylinderCount;
    return calculateEngine / 1000;
}

let engineParameters: number = calculateEngineCC(92, 80, 6);
console.log(engineParameters);



//function with validator
export function calculateEngineCC2(bore: number, stroke: number, cylinderCount: number): number {
    //validator
    if (bore < 1 || stroke < 1 || cylinderCount < 1) {
        throw new Error("Minimum entered value is 1");
    }
    // calculation
    const calculate: number = (Math.PI) / 4 * bore ** 2 * stroke * cylinderCount;
    return calculate / 1000;
}

try {
    let parameters: number = calculateEngineCC2(90, 75, 10);
    console.log(parameters);
} catch (error) {
    console.error("Failed calculation. Unusual input value", error);
}



//function with validator value and utilazing union types for the function
export function calculateEngineCC3(bore: number, stroke: number, cylinderCount: number): number | string {
    //validator
    if (bore < 1 || stroke < 1 || cylinderCount < 1) {
        return "You cannot input negative number";
    }
    //calcuation
    const calculate3: number = (Math.PI) / 4 * bore ** 2 * stroke * cylinderCount;
    return calculate3 / 1000;
}

try {
    let parameter3: number | string = calculateEngineCC3(86, 70, 6);
    console.log(parameter3);
} catch (error) {
    console.error("Failed calculation", error);
}