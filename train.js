console.log("TRAIN AREA!!!\n\n\n");

/*
    TASK L: 

        Shunday function yozing, u string qabul qilsin va string ichidagi
        hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
        MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
*/

function reverseSentence(revString) {
    const arr = revString.split(" ").map(element => 
        element.split("").reverse().join("")
    );

    return arr.join(" ");
}

console.log("Result:", reverseSentence("we like coding!"));