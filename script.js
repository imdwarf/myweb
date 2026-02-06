function randomChange() {
    return Math.floor(Math.random() * 600000 - 300000);
}

setInterval(() => {
    const buy = document.getElementById("sjc-buy");
    const sell = document.getElementByIdyId("sjc-sell");
    const changeEl = document.getElementById("sjc-change");

    let buyVal = parseInt(buy.innerText.replace(/\./g, ""));
    let sellVal = parseInt(sell.innerText.replace(/\./g, ""));
    let change = randomChange();

    buyVal += change;
    sellVal += change;

    buy.innerText = buyVal.toLocaleString("vi-VN");
    sell.innerText = sellVal.toLocaleString("vi-VN");

    changeEl.innerText =
        change > 0
            ? `▲ +${change.toLocaleString("vi-VN")}`
            : `▼ ${change.toLocaleString("vi-VN")}`;

    changeEl.className = change > 0 ? "up" : "down";
}, 5000);
