import fs from 'fs'

// Versione sincrona, bloccante
// const data = fs.readFileSync( './new.txt', 'utf8' );
// console.log(data);

// Asincrona, non bloccante
fs.readFile( "./new.txt", "utf8", function(error, data) {
    console.log(data);
} );

console.log( "Program ended" );