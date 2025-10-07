console.log(`===> javascript is running`)


// ternary operator

// let isLoggedIn = prompt(`Login Check:
//     Are you Logged in? (YES/NO)`)

//     let message = (isLoggedIn === "yes")
// ? "✅ Welcome back!" : "❌ Please login first.";

// alert(message)



// odd/even number

// let userInput = prompt(`Enter a Number:`)
// let number = parseInt(userInput,10)
// let message = isNaN(number)
// ? "⚠️ Please enter a valid number!" 
// : (number % 2 === 0)
//   ? `✅ ${number} is Even`
//   : `🔢 ${number} is Odd`;

//   alert(message)



// age checker

// let userInput = prompt(`Enter Your Age:`)
// let Age = parseInt(userInput,10)
// let message = isNaN(Age)
// ? "⚠️ Please enter a valid age!"
// : (Age >= 18)
// ? "✅ You are eligible to vote!"
// : "❌ You are not eligible to vote!";
// alert(message)



// discount applied

// let userInput = prompt(`Enter Your Total Amount For Get a Discount Offer:`)
// let discount = parseInt(userInput,10)
// let message = isNaN(discount)
// ? "⚠️ Please enter a minimum 1,000/- amount!"
// : (discount >= 1000)
// ? "🎉 Discount Applied!"
// : "😕 No Discount, add more items!/minimum 1,000/- amount!"

// alert(message)



// website is live/down

// let userInput = prompt(`Is website online? (YES/NO)`)
// let statusC = (userInput  && userInput.toLowerCase() === "yes")
// ? "🌐 Website is Live"
// : "⚠️ Website is Down";
// alert(statusC)



// Grade system

let userInput = prompt(`Enter Your Percentage for know a Grade:`)
let marks = parseInt(userInput, 10)
let message = isNaN(marks)
    ? "⚠️ Please enter valid marks!"
    : (marks >= 90)
        ? "Your Grade is A++ 🏆"
        : (marks >= 80)
            ? "Your Grade is A+ 🥇"
            : (marks >= 70)
                ? "Your Grade is A 🥈"
                : (marks >= 60)
                    ? "Your Grade is B++ 🥉"
                    : ( marks >= 50)
                        ? "Your Grade is C ✅"
                        : "You are Fail ❌";

alert(message)