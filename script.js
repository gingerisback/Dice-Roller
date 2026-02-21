function rollDice () {
    const numofdice = document.getElementById("numofdice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");

    let values = [];
    let images = "";

    for (let i = 0; i < numofdice; i++) {
        let value = Math.floor(Math.random() * 6) + 1;

        values.push(value);

        images += `<img src = "dice_images/dice${value}.png">`;
    }

    diceResult.textContent = "Dice: " + values.join(", ");
    diceImages.innerHTML = images;


}