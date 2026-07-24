let cart = [];

const buttons = document.querySelectorAll(".card button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const card = button.parentElement;

        const itemName = card.querySelector("h2").innerText;
        const itemPrice = card.querySelector("p").innerText;

        cart.push({
            name: itemName,
            price: itemPrice
        });

        alert(itemName + " added to cart!");

        console.log(cart);
    });
});
