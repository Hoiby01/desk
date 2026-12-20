//1. Grab glass from the page
const magnifyingGlass = document.querySelector(".magnifying-glass");
const picklesObject = document.querySelector("#pickles");
const objects = document.querySelectorAll(".object");

//2. Remember where the glass is
let x = 300;
let y = 300;
magnifyingGlass.style.left = x - 10 + "px";
magnifyingGlass.style.top = y - 10 + "px";

//3. When a key is pressed...
document.onkeydown = function (event) {
    //a. ignore non arrow keys
    if (!event.key.includes("Arrow")) return;

    //b. update: change x and y

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    //c. limit: don't let the them leave the desk
    if (x > 900) x = 900;
    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (y > 600) y = 600;

    //d. move: put the glass at the new position
    magnifyingGlass.style.left = x - 10 + "px";
    magnifyingGlass.style.top = y - 10 + "px";

    for (const object of objects) {
        if (object.offsetLeft === x && object.offsetTop === y) {
            object.classList.add("big");
        }
        else {
            object.classList.remove("big");
        }
    }
    
    /*console.log(x, y);
    if (picklesObject.offsetLeft === x && picklesObject.offsetTop === y) {
        picklesObject.classList.add("big");
    }
    else {
        picklesObject.classList.remove("big");
    }*/
}