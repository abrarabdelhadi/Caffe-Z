function startOrder(){
    let name = prompt("Enter your name");
    let gender = askGender();
    let drinkType = prompt("Hot or Cold drink?");
    let drinkName = prompt("Enter drink name");

    let title = (gender === "male") ? "Mr" : "Mrs";

    alert(
    "☕ Order Receipt\n\n" +
    "Welcome: " + title + " " + name + "\n\n" +
    "Drink Type: " + drinkType + "\n" +
    "Drink Name: " + drinkName
    );

    // DOM
    const userDiv = document.getElementById("userOrder");
    userDiv.innerHTML = "";

    const div = document.createElement("div");

    const p = document.createElement("p");
    p.textContent = "Your Order Details:";
    div.appendChild(p);

    const ol = document.createElement("ol");

    const data = [
        "Name: " + name,
        "Gender: " + gender,
        "Drink Type: " + drinkType,
        "Drink Name: " + drinkName
    ];

    data.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ol.appendChild(li);
    });

    div.appendChild(ol);
    userDiv.appendChild(div);

    document.getElementById("intro").textContent =
    "We provide the best coffee and drinks for our valued customers. Enjoy your stay!";
}

function askGender(){
    let gender = prompt("Enter your gender (male / female)");
    while(gender !== "male" && gender !== "female"){
        gender = prompt("Please enter a correct gender");
    }
    return gender;
}

/* Q1 */
const fruits = ["apple", "banana", "orange", "strawberry", "grape"];
const fruitsList = document.getElementById("fruitsList");

fruits.forEach(fruit => {
    const li = document.createElement("li");

    const img = document.createElement("img");
    img.src = `img/${fruit}.jpg`;

    const span = document.createElement("span");
    span.textContent = fruit;

    li.appendChild(img);
    li.appendChild(span);
    fruitsList.appendChild(li);
});

/* Q2 */
function findIndex(arr, num){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === num){
            return i;
        }
    }
    return -1;
}