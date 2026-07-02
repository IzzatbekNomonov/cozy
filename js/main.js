
const productPrice = 149.99;

const minusBtn = document.querySelector(".quantity button:first-child");
const plusBtn = document.querySelector(".quantity button:last-child");
const quantity = document.querySelector(".quantity span");

const price = document.querySelector(".price-rating h2");
const price2 = document.querySelector(".price2");


const bigImage = document.querySelector(".main-image img");
const images = document.querySelectorAll(".gallery img");

images.forEach(function(img){

    img.addEventListener("click", function(){

        let rasm = this.getAttribute("src");

        bigImage.setAttribute("src", rasm);

    });

});




let count = 1;


function updatePrice() {
    const total = productPrice * count;

    quantity.textContent = count;
    price.textContent = "$" + total.toFixed(2);
    price2.textContent = "$" + total.toFixed(2);
}


plusBtn.addEventListener("click", () => {
    count++;
    updatePrice();
});


minusBtn.addEventListener("click", () => {
    if (count > 1) {
        count--;
        updatePrice();
    }
});


updatePrice();