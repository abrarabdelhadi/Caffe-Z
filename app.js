document.getElementById("orderForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("username").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let orderType = document.getElementById("orderType").value;

    let drink = document.querySelector('input[name="drink"]:checked').value;

    // DOM OUTPUT
    const userDiv = document.getElementById("userOrder");
    userDiv.innerHTML = "";

    const div = document.createElement("div");

    const p = document.createElement("p");
    p.textContent = "Your Order Details:";
    div.appendChild(p);

    const ol = document.createElement("ol");

    const data = [
        "Name: " + name,
        "Age: " + age,
        "Gender: " + gender,
        "Order Type: " + orderType,
        "Drink: " + drink
    ];

    data.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ol.appendChild(li);
    });

    div.appendChild(ol);
    userDiv.appendChild(div);

    document.getElementById("intro").textContent =
    "Thanks for your order ❤️";
});