document.getElementById("checkBtn").addEventListener("click", function () {

    let budget = Number(prompt("Enter your total budget:"));
    let price = Number(prompt("Enter the item price:"));
    let savings = Number(prompt("Enter your savings (optional):"));

    // If user leaves savings empty, treat it as 0
    if (isNaN(savings)) {
        savings = 0;
    }

    let totalMoney = budget + savings;

    if (totalMoney >= price) {
        alert("🎉 You can afford this item! Your total money is: " + totalMoney);
    } else {
        alert("❌ You cannot afford this item. You need " + (price - totalMoney) + " more.");
    }
});