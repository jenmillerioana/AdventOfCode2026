console.log("Hello Ioana");

const fs = require('fs');

let arrayCountNumber = [];

try {
    const data = fs.readFileSync('input.txt', 'utf8');
    console.log(data);
    //# 1. First part 
    for (const numberlist of data.split(/\r?\n/)) {
        // console.log(lineArray)

        let number = parseInt(numberlist)
        console.log(number);

        let nrTimesFound = data.split(/\r?\n/).filter(x => x == number).length;

        if (arrayCountNumber.find(x => x.number === number)) {
            console.log('already exists');
        } else {
            arrayCountNumber.push({ number: number, count: nrTimesFound });
        }


    }


    let sort = arrayCountNumber.sort((a, b) => b.count - a.count);
    console.log(sort);

    let mult = 1;
    for (let i = 0; i <= 2; i++) {
        mult = mult * sort[i].number;
    }
    console.log(mult)

    // #2. Second Part 
    let sortReverse = arrayCountNumber.sort((a, b) => a.count - b.count);
    let mult2 = 1;
    for (let i = 0; i <= 2; i++) {
        mult2 = mult2 * sortReverse[i].number;
    }
    console.log(mult2)

} catch (err) {
    console.error(err);
}