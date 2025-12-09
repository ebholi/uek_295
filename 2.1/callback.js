const num = process.argv[2];

function double(num, callback) {
    const result = num * 2;
    callback(result);
}

double(num, function double(result) {
    console.log(`Das Doppelte von ${num} ist: ${result}.`);
});