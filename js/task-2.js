/**
 * Truncates a message to a given maximum length, adding an ellipsis
 * if the original message exceeds that length.
 *
 * @param {string} message - message to format
 * @param {number} maxLength - maximum allowed length
 * @returns {string} original message or truncated message with "..."
 */
function formatMessage(message, maxLength) {
    if (message.length <= maxLength) {
        return message;
    }

    return `${message.slice(0, maxLength)}...`;
}

console.log("Task 2");
console.log(formatMessage("Curabitur ligula sapien", 16)); // "Curabitur ligula..."
console.log(formatMessage("Curabitur ligula sapien", 23)); // "Curabitur ligula sapien"
console.log(formatMessage("Vestibulum facilisis purus nec", 20)); // "Vestibulum facilisis..."
console.log(formatMessage("Vestibulum facilisis purus nec", 30)); // "Vestibulum facilisis purus nec"
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 15)); // "Nunc sed turpis..."
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 41)); // "Nunc sed turpis a felis in nunc fringilla"
