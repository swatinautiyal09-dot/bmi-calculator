// console.log(document)
// 
// let a=document.getElementById("heading")

// a.innerHTML="hi <br> from js"
// console.log(a)


// function changeHeading(){
//     let a=document.getElementById("heading")
//     a.innerHTML="hi from js"


// }


// let value=document.getElementById("heading").innerText
// console.log(value);
// let height=document.getElementById("height").value
// console.log(height);

// function bmi(){
//     let height=document.getElementById("height").value
//     let weight=document.getElementById("weight").value
//     let category=""
    
//     let result=weight/(height*height)

//          if (bmi < 18.5) {
//         result = "Underweight";
//     } 
//     else if (bmi >= 18.5 && bmi <= 24.9) {
//         result = "Normal weight";
//     } 
//     else if (bmi >= 25 && bmi <= 29.9) {
//         result = "Overweight";
//     } 
//     else {
//         result = "Obese";
//     }
//     console.log(result.toFixed(2))
// console.log(height,weight);

// }


// function bmi() {
//     let height = document.getElementById("height").value;
//     let weight = document.getElementById("weight").value;

//     height = height / 100;  // convert cm → meters

//     let bmiValue = weight / (height * height);
//     bmiValue = bmiValue.toFixed(2);

//     let category = "";

//     if (bmiValue < 18) {
//         category = "Underweight";
//     } 
//     else if (bmiValue >= 18 && bmiValue <= 25) {
//         category = "Normal weight";
//     } 
//     else if (bmiValue >= 25 && bmiValue <= 30) {
//         category = "Overweight";
//     } 
//     else {
//         category = "Obese";
//     }

//     console.log(category,bmiValue)

//     document.getElementById("bmiresult").innerText = '${result} (${category})';
    

// }


function bmi() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    height = height / 100;  // convert cm → meters

    let bmiValue = weight / (height * height);
    bmiValue = bmiValue.toFixed(2);

    let category = "";

    if (bmiValue < 18) {
        category = "Underweight";
    } 
    else if (bmiValue >= 18 && bmiValue <= 25) {
        category = "Normal weight";
    } 
    else if (bmiValue >= 25 && bmiValue <= 30) {
        category = "Overweight";
    } 
    else {
        category = "Obese";
    }

    console.log(category, bmiValue);

    // FIXED ↓ use backticks ` `
    document.getElementById("bmiResult").innerText = `${bmiValue} (${category})`;
}
