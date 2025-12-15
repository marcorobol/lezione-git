function sleep (ms, v = "default") {
    return new Promise( (res, rej) => setTimeout( () => rej(v), ms ) )
}

try {
    sleep(5000, "p1")
    .then( console.log )
    .catch( e => console.log(e) );
} catch (error) {
    console.error(error)
}



async function main () {
    console.log("main");
    for (let i = 0; i < 5; i++) {
        let o = await console.log(i);
    }
    try {
        throw "e1";
    } catch (error) {
        console.error(error);
    }
    return "10";
}
const p1 = main();
const p2 = main();

console.log("End program");