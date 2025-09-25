class Calculator {
add(a, b) {
if (typeof a !== 'number' || typeof b !== 'number') {
throw new Error('invalid input: both arguments must be numbers');
}
return a + b;
}
subract(a, b) {
if (typeof a !== 'number' || typeof b != 'number') {
throw new Error('inavlid input: both arguments must be numbers');
}
return a - b;
}
}
