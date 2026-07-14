//Type Annotation
let cityName : string = "Karachi";
let totalProjects :number = 17;
let isCompleted : boolean= true;
//TypeScript Arrays
let favoriteTechnologies : string[] = ["JS","TS","React"];
//TypeScript Function
function getProjectDetails(projectName : string,daysToBuild:number) : string{
  return `Project ${projectName} Will Take ${daysToBuild} Days To Complete`
}
let details = getProjectDetails("MaintainIQ",1);

//Tuples (Fixed-Length Arrays)
let courseStatus : [string,number,boolean] = ["Web Development",7,true];

//Union Types
function printId(id : string | number):void{
  console.log(`your id is ${id}`);
  
}
printId(777873);

export {};
