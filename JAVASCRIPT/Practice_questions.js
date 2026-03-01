//practice question 1.
const product={
    fullName:"Ballpen",
    rating:4,
    price:270,
    isDeal:false,
    offer:5
};
console.log(product)

//practice question 2.
const profile={
    userName:"ram sharma",
    followers:375,
    following:4,
    post:123,
    isFollow:true,
};
console.log(profile);
console.log(typeof profile.isFollow);

//practice question 3.
// let num=prompt("enter a number:");
// if(num%5==0){
//     console.log( num,"is a multiple of 5");
// }else{
//     console.log( num,"is not multiple of 5");
// }

//practice question 4.
// let gameName = 25;
// let userName=prompt("guess the game number:");

//  while (userName != gameName){
//     userName=prompt("enter again:");
//  }
// console.log("Congratulations! You guessed the right number.");

// let gameName = 25;
// let userName;

// do {
//     userName = (prompt("Guess the game number:"));//prompt returns number as a string 
// } while (userName != gameName);

// console.log("Congratulations! You guessed the right number.");

//practice question 5.
let FullName1=prompt("enter your FullName without spaces:");
let UserName1="@" +FullName1 +FullName1.length;
console.log(UserName1);