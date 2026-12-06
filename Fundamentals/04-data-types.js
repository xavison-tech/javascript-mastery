// Create a small patient record using at least these values:
// - Patient name
// - Age
// - Body temperature
// - Admission status
// - Discharge date (initially no date)
// - Medicines (array)
// - Patient details (object)
// Then use typeof to inspect the values

let patientName = 'John Doe';
let age = 35;
let bodyTemperature = 98.6;
let admissionStatus = 'Admitted';
let dischargeDate = null;
let medicines = ['Paracetamol', 'Ibuprofen'];
let patientDetails = {
    gender: 'Male',
    bloodType: 'O+'
};

console.log('Patient Name:', patientName, typeof patientName);
console.log('Age:', age, typeof age);
console.log('Body Temperature:', bodyTemperature, typeof bodyTemperature);
console.log('Admission Status:', admissionStatus, typeof admissionStatus);
console.log('Discharge Date:', dischargeDate, typeof dischargeDate);
console.log('Medicines:', medicines, typeof medicines);
console.log('Patient Details:', patientDetails, typeof patientDetails);