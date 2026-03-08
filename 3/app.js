let num = +prompt("Enter a number:");

if (num > 0) {
    document.writeln("The number is positive.");
} else if (num < 0) {
    document.writeln("The number is negative.");
} else if (num == 0) {
   document.writeln("The number is zero.");
} else {
    document.writeln("That's not a valid number!");
}