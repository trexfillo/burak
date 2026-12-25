console.log("TRAIN AREA!!!\n\n\n");

/*
    TASK N:

        Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham,
        orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

        MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

function palindromCheck(palindrom: string): boolean{
    const str: string = palindrom.split("").reverse().join("");
    return str === palindrom;
}

console.log("Result:", palindromCheck("dad"));


/*
    TASK M: 

        Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va 
        array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, 
        hosil bolgan objectlarni array ichida qaytarsin.
        MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// interface squared {
//     number: number;
//     square: number;
// };

// function getSquareNumbers(arr : number[]): squared[] {
//     const squaredArr : squared[] = [];

//     for (let i = 0; i < arr.length; i++) {
//         squaredArr.push({number: arr[i], square: arr[i]*arr[i]});
//     }

//     return squaredArr;
// };


// console.log("Result:", getSquareNumbers([1, 2, 3]));




/*
    TASK L: 

        Shunday function yozing, u string qabul qilsin va string ichidagi
        hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
        MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
*/

// function reverseSentence(revString: string) {
//     const arr = revString.split(" ").map(element => 
//         element.split("").reverse().join("")
//     );

//     return arr.join(" ");
// }

// console.log("Result:", reverseSentence("we like coding!"));