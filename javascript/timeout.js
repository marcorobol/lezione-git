// const v = setTimeout( ()=>console.log('done'), 1000 );

setTimeout(()=>{
    console.log('1000ms');      // 1000ms
    setTimeout(()=>{
        console.log('5000ms')   // 5000ms
    }, 5000)                    // then, wait for another 5 seconds
}, 5000)                        // first, wait 1 second

console.log( "Program ended" );