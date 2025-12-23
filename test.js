let str = "Interview, Happy!"
function reverse(str) {
    let reveresed = ""
    for (let index = str.length - 1; index >= 0; index--) {
        reveresed += str[index];


    }
    return reveresed
    console.log(reveresed);
}

