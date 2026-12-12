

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


// Map and FIlter chaining function

let admintedPatients=hospitalPatients.filter(function(patients){
    return patients.status==="Admitted" || patients.age<=18;
}).map(function(patient){
    return  patient.name
});
console.log('Admitted Patients Names:', admintedPatients);


// Find Method -> returns the first element that satisfies a given condition as a object not an array.

let patient=hospitalPatients.find(function(patients){
    return patients.age > 60;
});
console.log(" Patient:", patient);

let pendingPatient=hospitalPatients.find(function(patients){
    return patients.status==="Pending";
});
console.log("Pending Patient:", pendingPatient);

// Some Method -> returns true if at least one element in the array satisfies a given condition, otherwise returns false.
let hasDischargedPatients = hospitalPatients.some(function(patient) {
    return patient.status === "Discharged";
});
console.log("Has Discharged Patients:", hasDischargedPatients); 

// Every Method -> returns true if all elements in the array satisfy a given condition, otherwise returns false.


let isAllPattientAged15 = hospitalPatients.every(function(patient) {
    return patient.age >= 15;
});
console.log("All Patients Aged 15 or Older:", isAllPattientAged15);

let patientList =hospitalPatients.some(function(patient){
    return patient.age >= 60 && patient.status==="Admitted";
});
console.log("Is there any patient aged 60 or older and admitted?", patientList);

let patientNmaes=hospitalPatients.map(function(patient){
    return patient.name;
})

console.log("Patient Names:", patientNmaes);

let ageAbove30=hospitalPatients.filter(function(patient){
    return patient.age > 30;
});
console.log("Patients Aged Above 30:", ageAbove30);

let upperCaseNames=hospitalPatients.map(function(patient){
    return patient.name.toUpperCase();
}
);
console.log("Uppercase Patient Names:", upperCaseNames); 

let findPeter=hospitalPatients.filter(function(patient){
    return patient.name==="Peter";
});
console.log("Find Peter",findPeter);

let isPatient18=hospitalPatients.some(function(patient){
    return patient.age < 18
})
console.log(isPatient18)

let hasPatient10=hospitalPatients.every(function(patient){
    return patient.age >10;
});
console.log(hasPatient10);

let isAdmitted=hospitalPatients.filter(function(patient){
    return patient.status==="Admitted" && patient.age >=18;
}).map(function(patient){
    return patient.name.toUpperCase();
});

console.log(isAdmitted);

// Reduce mthod -> used to reduce all elements of an array into a single value.
let pending_Patient=hospitalPatients.reduce(function(acc,curr){
    if(patient.status==="Admitted"){
        return acc+1
    }
    return acc
},0)
console.log("totalPatientAge",pending_Patient);

let ageAbove40=hospitalPatients.find(function(patient){
    if(patient.status==="Admitted" && patient.age> 40){
    return patient
    }
})

console.log(ageAbove40)