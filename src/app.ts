 //Type Annotation //

let cityName : string = "Karachi";
let totalProjects :number = 17;
let isCompleted : boolean= true;

//TypeScript Arrays //

let favoriteTechnologies : string[] = ["JS","TS","React"];

//TypeScript Function //

function getProjectDetails(projectName : string,daysToBuild:number) : string{
  return `Project ${projectName} Will Take ${daysToBuild} Days To Complete`
}
let details = getProjectDetails("MaintainIQ",1);

//Tuples (Fixed-Length Arrays) //

let courseStatus : [string,number,boolean] = ["Web Development",7,true];

//Union Types 

function printId(id : string | number):void{
  console.log(`your id is ${id}`);
  
}
printId(777873);

 //Type Alias //

type MobilePhone ={
  brand :string,
  model :string,
  ram : number,
  has5G : boolean
}
let phone_1 : MobilePhone ={
  brand : "Iphone",
  model : "LLA",
  ram : 516,
  has5G : true
}
type Car ={
  readonly registrationNumber :string
  brand : string,
  model : string,
  year : number,
  color? : string
}
let corolla:Car={
  registrationNumber:"NGR1234567",
  brand : "Toyota",
  model :"GLi",
  year :2026,
  color:"Black"
}
let mahran :Car={
  registrationNumber : "LMC45678",
  brand : "Suzuki",
  model:"VXR",
  year : 2015,
}

type Book ={
  readonly Id : string,
  Tiltle : string,
  Author : string,
  Price : number,
  isAvailable? : boolean
}
let ArtificialIntelligence :Book={
  Id : "TTT-333",
  Tiltle :"Agentic Ai",
  Author : "Zeeshan Usmani",
  Price : 3000
}
console.log(`${ArtificialIntelligence.Author} Book Name is ${ArtificialIntelligence.Tiltle}`);

//Interface 

interface user {
  userName : string;
  Email : string;
}
interface Admin extends user {
  adminLevel : number;
}
let admin_1 :Admin = {
     userName:"abdul mateen",
     Email : "innovatecode121@gmail.com",
     adminLevel:10
}
