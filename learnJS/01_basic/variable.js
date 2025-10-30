// Ways to declare variable in JS

const userName = "JS User" // syntax to define constant variable

// userName = "New Name" // We'll get error as we can't change constant value

let userEmail = "abc@abc.com" // Recommended way to declare variable, we can change value of these variable

var userLocation = "India"  // Not recommended, var has issue with the scope (block, functional)

userJob = "User"  // Not recommended, old way

let isUserActive;  // Just declared the variable, but did not assigned any value, by default it will be set to Undefined

console.log(isUserActive)  // Undefined 


console.table([userName, userEmail, userLocation, userJob, isUserActive]) // print data in tabular format like below

/*
┌─────────┬───────────────┐
│ (index) │ Values        │
├─────────┼───────────────┤
│ 0       │ 'JS User'     │
│ 1       │ 'abc@abc.com' │
│ 2       │ 'India'       │
│ 3       │ 'User'        │
│ 4       │ undefined     │
└─────────┴───────────────┘
*/