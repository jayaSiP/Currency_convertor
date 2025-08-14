function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let fromCurrency = document.getElementById("fromCurrency").value.toUpperCase();
    let toCurrency = document.getElementById("toCurrency").value.toUpperCase();
    let resultElement = document.getElementById("result");

    // Show loading spinner
    document.getElementById("spinner").style.display = "block";
    resultElement.classList.remove("show"); // Hide result while loading
    resultElement.innerText = ""; // Clear previous result

    fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {
        let rate = data.rates[toCurrency];

        if (rate) {
            let convertedAmount = (amount * rate).toFixed(2);
            resultElement.innerText = `Converted Amount: ${convertedAmount} ${toCurrency}`;
            resultElement.classList.add("show"); // Smoothly show result
        } else {
            resultElement.innerText = "Invalid currency code. Try again!";
        }
    })
    .catch(error => {
        resultElement.innerText = "Error fetching rates. Check your input.";
        console.error("Error:", error);
    })
    .finally(() => {
        document.getElementById("spinner").style.display = "none"; // Hide spinner after request completes
    });
}
