// TASK -> Finding the largest numbers


// METHOD -> FOR LOOP
const numbers = [12, 45, 7, 89, 23, 56];

let findLargest=(num)=>{
     let largest=num[0]
    for(let i=0;i<num.length;i++){
       
        if(num[i]>largest)
        {
            largest=num[i];
        }
       
    }
     return largest
}


console.log(findLargest(numbers));

