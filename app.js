const input=require("prompt-sync")();
let feedBack=[];
let satisfactionRatings=[];
let continueAdding="yes";
while (continueAdding=="yes"){
    let comment=input("enter comment: ");
    feedBack.push(comment);
    let rating=input("enter rating: ");
    satisfactionRatings.push(rating);
    continueAdding=input("would you like to add another rating?");

}
console.table(feedBack);
console.table(satisfactionRatings);
