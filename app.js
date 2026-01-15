// /******************** 1. Power Function ********************/
// function power(a, b) {
//     let result = 1;
//     for (let i = 0; i < b; i++) {
//         result *= a;
//     }
//     return result;
// }
// console.log("Power:", power(2, 3));

// /******************** 2. Leap Year ********************/
// function isLeapYear(year) {
//     return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
// }
// console.log("Leap Year:", isLeapYear(2020));

// /******************** 3. Area of Triangle ********************/
// function semiPerimeter(a, b, c) {
//     return (a + b + c) / 2;
// }

// function triangleArea(a, b, c) {
//     let S = semiPerimeter(a, b, c);
//     return Math.sqrt(S * (S - a) * (S - b) * (S - c));
// }
// console.log("Triangle Area:", triangleArea(3, 4, 5));

// /******************** 4. Average & Percentage ********************/
// function calculateAverage(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function calculatePercentage(m1, m2, m3) {
//     return ((m1 + m2 + m3) / 300) * 100;
// }

// function mainFunction(m1, m2, m3) {
//     console.log("Average:", calculateAverage(m1, m2, m3));
//     console.log("Percentage:", calculatePercentage(m1, m2, m3) + "%");
// }
// mainFunction(80, 90, 70);

// /******************** 5. Custom indexOf ********************/
// function customIndexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i;
//         }
//     }
//     return -1;
// }
// console.log("Index:", customIndexOf("hello", "e"));

// /******************** 6. Delete Vowels ********************/
// function removeVowels(sentence) {
//     return sentence.replace(/[aeiouAEIOU]/g, "");
// }
// console.log("Without Vowels:", removeVowels("Hello World"));

// /******************** 7. Count Two Vowels in Succession ********************/
// function countDoubleVowels(text) {
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let i = 0; i < text.length - 1; i++) {
//         if (vowels.includes(text[i]) && vowels.includes(text[i + 1])) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log("Double Vowels:", countDoubleVowels("Pleases read this application and give me gratuity"));

// /******************** 8. Distance Conversion ********************/
// function meters(km) {
//     console.log("Meters:", km * 1000);
// }
// function feet(km) {
//     console.log("Feet:", km * 3280.84);
// }
// function inches(km) {
//     console.log("Inches:", km * 39370.1);
// }
// function centimeters(km) {
//     console.log("Centimeters:", km * 100000);
// }

// let distance = 5;
// meters(distance);
// feet(distance);
// inches(distance);
// centimeters(distance);

// /******************** 9. Overtime Pay ********************/
// function overtimePay(hoursWorked) {
//     let overtime = hoursWorked > 40 ? (hoursWorked - 40) * 12 : 0;
//     console.log("Overtime Pay: Rs.", overtime);
// }
// overtimePay(45);

// /******************** 10. Currency Notes ********************/
// function currencyNotes(amount) {
//     let hundreds = Math.floor(amount / 100);
//     amount %= 100;
//     let fifties = Math.floor(amount / 50);
//     amount %= 50;
//     let tens = Math.floor(amount / 10);

//     console.log("100 Notes:", hundreds);
//     console.log("50 Notes:", fifties);
//     console.log("10 Notes:", tens);
// }
// currencyNotes(880);
