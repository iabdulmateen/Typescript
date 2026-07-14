"use strict";
//Type Annotation
let cityName = "Karachi";
let totalProjects = 17;
let isCompleted = true;
//TypeScript Arrays
let favoriteTechnologies = ["JS", "TS", "React"];
//TypeScript Function
function getProjectDetails(projectName, daysToBuild) {
    return `Project ${projectName} Will Take ${daysToBuild} Days To Complete`;
}
let details = getProjectDetails("MaintainIQ", 1);
//Tuples (Fixed-Length Arrays)
let courseStatus = ["Web Development", 7, true];
//Union Types
function printId(id) {
    console.log(`your id is ${id}`);
}
printId(777873);
