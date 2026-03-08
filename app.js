console.log("Hello World")

const money = 32;
const cost = 20;

if (money >= cost) {
    const moneyLeft = money - cost;
    console.log(`Can afford item with $${moneyLeft} to spare`);
} else {
    console.log("Can't afford item");
}