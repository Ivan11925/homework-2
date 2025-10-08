const sliderInput = document.querySelector(".slider__input");
const sliderImage = document.querySelector(".slider__image");

function resizeImage(value) {
  const size = 100 + value * 2;
  sliderImage.style.width = size + "px";
  sliderImage.style.height = size + "px";
}

const debouncedResize = _.debounce((event) => {
  resizeImage(event.target.value);
}, 100);

sliderInput.addEventListener("input", debouncedResize);

resizeImage(sliderInput.value);

const box = document.getElementById("box");

function moveBox(event) {
  const offsetX = box.offsetWidth / 2;
  const offsetY = box.offsetHeight / 2;
  box.style.left = event.clientX - offsetX + "px";
  box.style.top = event.clientY - offsetY + "px";
}

const debouncedMoveBox = _.debounce(moveBox, 100);

window.addEventListener("mousemove", debouncedMoveBox);
