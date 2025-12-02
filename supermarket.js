const items = ["apple", "banana", "pineapple"]; // global variables declaration

function purchaseItems(itemsToPurchase, quantity) {
    if (!items.includes(itemsToPurchase)) {
        console.log("Error: Invalid item! Unable to complete purchase");
        return;
    }

    if (isNaN(quantity)) {
        console.log("Error: Invalid quantity! Unable to complete purchase");
        return;
    }

    let price;
    if (itemsToPurchase === "apple") {
        price = 1.99;
    } else if (itemsToPurchase === "banana") {
        price = 0.99;
    } else if (itemsToPurchase === "pineapple") {
        price = 2.99;
    }

    const totalPrice = price * quantity;

    console.log(
        `Thanks for shopping! You purchased ${quantity} ${itemsToPurchase}(s). The total price is $${totalPrice}`
    );
}

function addItem(newItem) {
    items.push(newItem);
    console.log(`${newItem} successfully added to the supermarket!`);
}

console.log("Welcome to Flatiron Supermarket!");

purchaseItems("apple", 5);
purchaseItems("nonexistent item", 5);
purchaseItems("banana", "I am not a number");
purchaseItems("banana",8);
addItem("cucumber");
