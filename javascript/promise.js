function sleep (ms, v = "default") {
    return new Promise( res => setTimeout( () => res(v), ms ) )
}

// const p1 = sleep(5000, "p1")
// .then( console.log )
// .then( () => sleep(5000, "p2") )
// .then( v => console.log(v) );

    // var v1 = await sleep(5000, "p1");
    // console.log( v1 );
    // await sleep(5000);
    // console.log("p2");

async function main () {
    console.log("main");
    for (let i = 0; i < 5; i++) {
        let o = await console.log(i);
    }
    return "10";
}
const p1 = main();
const p2 = main();
console.log("End program");