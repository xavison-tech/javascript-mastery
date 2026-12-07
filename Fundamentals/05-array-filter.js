let hospitalPatients = [
    { name: "John", status: "Admitted" },
    { name: "David", status: "Discharged" },
    { name: "Alex", status: "Admitted" },
    { name: "Sam", status: "Pending" }
];

// TODO: Find only admitted patients

let AdmittedPatients=hospitalPatients.filter(function(patients){
    return patients.status === "Admitted";
});

console.log("Admitted Patients:", AdmittedPatients);