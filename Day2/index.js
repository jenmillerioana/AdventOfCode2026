console.log("Hello Ioana");

const fs = require('fs');

let arrayCountNumber = [];
let x = 'roygbv';

let positions = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6
}

try {
    const data = fs.readFileSync('input.txt', 'utf8');
    console.log(data);
    //# 1. First part 
    //startPosition = "r";
    //sumPositions = 0;

    // First Part
    // for (const letters of data.split(/\r?\n/)) {
    //     for(const l of letters){
    //        // console.log(l);
    //         //console.log(positions[l])
    //         let letterPosition = parseInt(positions[l]);
    //         let difference = 0;
    //         console.log(`letter postion ${letterPosition} and  ${positions[startPosition]}`)
    //         if(letterPosition === parseInt(positions[startPosition])){
    //             console.log(`hit 6 `);
    //             difference = 6;
    //         }else{
    //             difference = letterPosition - positions[startPosition];
    //             console.log(difference);
    //         }

    //         if(difference < 0){
    //             sumPositions = sumPositions + 6 + difference;
    //         }else{
    //             sumPositions = sumPositions + difference;
    //         }

    //         console.log(sumPositions);
    //         startPosition = l;
    //     }
    // }

    // console.log(sumPositions);

    //Second Part 

    let letters = data.split(/\r?\n/);
    let letterArrays = [];

    for (const letters of data.split(/\r?\n/)) {
        for (const l of letters) {
            //console.log(l);
            //console.log(positions[l]);
            letterArrays.push(l);

        }
    }


    let r = letterArrays.filter(letter => letter == 'r');
    let o = letterArrays.filter(letter => letter == 'o');
    let y = letterArrays.filter(letter => letter == 'y');
    let g = letterArrays.filter(letter => letter == 'g');
    let b = letterArrays.filter(letter => letter == 'b');
    let v = letterArrays.filter(letter => letter == 'v');

    let numberOfR = (r.length) <= 0 ? 0 : r.length * 6;
    let numberOfO = (o.length - 1) <= 0 ? 0 : (o.length - 1) * 6;
    let numberOfY = (y.length - 1) <= 0 ? 0 : (y.length - 1) * 6;
    let numberOfG = (g.length - 1) <= 0 ? 0 : (g.length - 1) * 6;
    let numberOfB = (b.length - 1) <= 0 ? 0 : (b.length - 1) * 6;
    let numberOfV = (v.length - 1) <= 0 ? 0 : (v.length - 1) * 6;

    let arrayPush = [];

    r.length > 0 ? arrayPush.push("r") : 0;
    v.length > 0 ? arrayPush.push("v") : 0;
    b.length > 0 ? arrayPush.push("b") : 0;
    g.length > 0 ? arrayPush.push("g") : 0;
    y.length > 0 ? arrayPush.push("y") : 0;
    o.length > 0 ? arrayPush.push("o") : 0;

    let sumTotal = 0;

    for(let i = 0; i< arrayPush.length-1; i++){
        let distance =  positions[arrayPush[i+1]] - positions[arrayPush[i]];

        if(distance < 0){
            distance = distance + 6;
            console.log(`negative distance ${distance}`)
        }
        sumTotal = sumTotal + distance;
    }

    console.log(`sum positions ${sumTotal}`);


    console.log(numberOfR);
    console.log(numberOfO);
    console.log(numberOfY);
    console.log(numberOfG);
    console.log(numberOfB);
    console.log(numberOfV);

    let sum = numberOfR + numberOfO + numberOfY + numberOfG + numberOfB  + numberOfV + sumTotal;
    console.log(sum);

} catch (err) {
    console.error(err);
}
