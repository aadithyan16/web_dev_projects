let countDisplay = document.getElementById("count")
var count = 0

function increase(){
    count += 1
    countDisplay.textContent = count
}

function decrease(){
    count -= 1  
    if (count<0) {
        count = 0
        alert("Count can't be negative!!")
    } 
    else {
    }
    countDisplay.textContent = count

}

const increaseFun = document.getElementById("increase")
increaseFun.addEventListener(`click`, increase)

const decreaseFun = document.getElementById("decrease")
decreaseFun.addEventListener('click', decrease)
