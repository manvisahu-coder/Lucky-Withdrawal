//ARE YOU READY TO SEE WHAT LUCKS BRINGS YOU??
const GamerName = prompt("enter your name");
const luckyNum = [7,9,3,1,8,5];
const playNum = Math.floor(Math.random() * 10);
console.log("Player Name: " , GamerName.toUpperCase());
console.log("Your lucky Num : " , playNum);

if(playNum === luckyNum[0]){
    console.log("you win a macbook💻");
}

else if(playNum === luckyNum[1]){
    console.log("you win iphone 📱");
}
else if(playNum === luckyNum[2]){
    console.log("you win a VIP Chai & Samosa treat!☕🥟 ");
}
else if(playNum === luckyNum[3]){
    console.log("you wim a dairy milk 🍫");
}
else if(playNum === luckyNum[4]){
    console.log("you win zero bugs in your next code!🐛");
}
else if(playNum === luckyNum[5]){
    console.log("you win 1 million Dollars...in your dreams!💸😴");
}
else{
    console.log("better luck next time");
}
