const fs = require('fs');
const readline = require('readline');

// chytaemo fayl
fs.readFile('info.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('pomilka pry chytanni faylu:', err);
        return;
    }
    console.log('vmist faylu info.txt:');
    console.log(data);
});

// zapis z konsoli u fayl
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('vvedit tekst dlya zapisu u fayl: ', (answer) => {
    fs.appendFile('info.txt', '\n' + answer, (err) => {
        if (err) {
            console.log('pomilka zapisu');
        } else {
            console.log('tekst zapisano u fayl!');
        }
        rl.close();
    });
});
