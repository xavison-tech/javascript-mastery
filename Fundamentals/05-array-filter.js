

let hospitalPatients = [
    { name: "John", age: 25, status: "Admitted" },
    { name: "David", age: 45, status: "Discharged" },
    { name: "Alex", age: 17, status: "Admitted" },
    { name: "Sam", age: 32, status: "Pending" },
    { name: "Peter", age: 65, status: "Admitted" },
    { name: "Michael", age: 15, status: "Pending" }
];
// FILTER METHOD  -> Selects specific records from an array based on a
//  given condition and returns a new array containing all elements 
// that satisfy that condition.

// TODO: Find only admitted patients

let AdmittedPatients=hospitalPatients.filter(function(patients){
    return patients.status === "Pending" || patients.age >= 60;
});

console.log("Admitted Patients:", AdmittedPatients);

// MAP METHOD ->Transforms each element in an array based on a given 
// operation and returns a new array containing the transformed elements.

let patientNames=hospitalPatients.map(function(patients){
    return patients.name +"-"+"Age:"+patients.age;
});
console.log("Patient Names:", patientNames);

// Filter and Map Methods

let pendingPatients=hospitalPatients.filter(function(patients){
    return patients.status==="Pending";

})

let patientNamesPending =pendingPatients.map(function(patients){
    return `${patients.name}`;
});
console.log("Pending Patient Names:", patientNamesPending);
