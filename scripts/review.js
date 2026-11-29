const params = new URLSearchParams(window.location.search);
const productId = params.get("product");
const rating = params.get("rating");
const installationDate = params.get("installation-date");

const confirmationMessage = document.querySelector("#confirmation-message");
const reviewCountOutput = document.querySelector("#review-count");

const productNames = {
    "fc-1888": "flux capacitor",
    "fc-2050": "power laces",
    "fs-1987": "time circuits",
    "ac-2000": "low voltage reactor",
    "jj-1969": "warp equalizer",
};

if (productId && rating && installationDate) {
    let reviewCount = Number(localStorage.getItem("productReviewCount")) || 0;
    reviewCount += 1;

    localStorage.setItem("productReviewCount", reviewCount);

    const productName = productNames[productId] || productId;
    confirmationMessage.textContent = `Thank you for reviewing the ${productName}.`;
    reviewCountOutput.textContent = `Reviews completed: ${reviewCount}`;
} else {
    confirmationMessage.textContent = `No complete review was received. Please submit the form first.`;
}
