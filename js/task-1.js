/**
 * Builds a message about a repair droid purchase, taking into account
 * the customer's available funds.
 *
 * @param {number} quantity - number of droids ordered
 * @param {number} pricePerDroid - price of a single droid
 * @param {number} customerCredits - amount of credits on the customer's account
 * @returns {string} purchase message or an insufficient funds message
 */
function makeTransaction(quantity, pricePerDroid, customerCredits) {
    const totalPrice = quantity * pricePerDroid;

    if (totalPrice > customerCredits) {
        return "Insufficient funds!";
    }

    return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

console.log("Task 1");
console.log(makeTransaction(5, 3000, 23000)); // "You ordered 5 droids worth 15000 credits!"
console.log(makeTransaction(3, 1000, 15000)); // "You ordered 3 droids worth 3000 credits!"
console.log(makeTransaction(10, 5000, 8000)); // "Insufficient funds!"
console.log(makeTransaction(8, 2000, 10000)); // "Insufficient funds!"
console.log(makeTransaction(10, 500, 5000)); // "You ordered 10 droids worth 5000 credits!"
