"use strict";
//Type Annotation //
Object.defineProperty(exports, "__esModule", { value: true });
let cityName = "Karachi";
let totalProjects = 17;
let isCompleted = true;
//TypeScript Arrays //
let favoriteTechnologies = ["JS", "TS", "React"];
//TypeScript Function //
function getProjectDetails(projectName, daysToBuild) {
    return `Project ${projectName} Will Take ${daysToBuild} Days To Complete`;
}
let details = getProjectDetails("MaintainIQ", 1);
//Tuples (Fixed-Length Arrays) //
let courseStatus = ["Web Development", 7, true];
//Union Types 
function printId(id) {
    console.log(`your id is ${id}`);
}
printId(777873);
let phone_1 = {
    brand: "Iphone",
    model: "LLA",
    ram: 516,
    has5G: true
};
let corolla = {
    registrationNumber: "NGR1234567",
    brand: "Toyota",
    model: "GLi",
    year: 2026,
    color: "Black"
};
let mahran = {
    registrationNumber: "LMC45678",
    brand: "Suzuki",
    model: "VXR",
    year: 2015,
};
let ArtificialIntelligence = {
    Id: "TTT-333",
    Tiltle: "Agentic Ai",
    Author: "Zeeshan Usmani",
    Price: 3000
};
console.log(`${ArtificialIntelligence.Author} Book Name is ${ArtificialIntelligence.Tiltle}`);
let admin_1 = {
    userName: "abdul mateen",
    Email: "innovatecode121@gmail.com",
    adminLevel: 10
};
//# sourceMappingURL=app.js.map