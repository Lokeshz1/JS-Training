
function displayResult (result) {
    console.log(result);
}

function checkEvenOrOdd (number, callback) {

    if (number % 2 === 0) {
        callback('Even')
    }
    else {
        callback('Odd')
    }
    
}

checkEvenOrOdd(10, displayResult)
checkEvenOrOdd(7, displayResult)