let age = parseInt(prompt("Enter your age:"));
let gender = prompt("Enter your gender (male/female):").toLowerCase();

if (age <= 20) {
  console.log("< 20");
} else if (age <= 40) {
  console.log("< 40");
} else if (age <= 60) {
  console.log("< 60");
} else if (age <= 80) {
  console.log("< 80");
} else if (age <= 100) {
  console.log("< 100");
}

if (age < 18) {
  console.log("You cannot vote");
} else if (age >= 18 && age <= 60) {
  if (gender === "male") {
    console.log("Room no. 30");
  } else if (gender === "female") {
    console.log("Room no. 21");
  }
} else if (age > 60) {
  if (gender === "male") {
    console.log("Room no. 31");
  } else if (gender === "female") 
    console.log("Room no. 22");
}
