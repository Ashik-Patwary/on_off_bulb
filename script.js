const onBtn = document.getElementById("onBtn");
const offBtn = document.getElementById("offBtn");
const bulb = document.getElementById("bulb");

onBtn.addEventListener("click", () => {
    bulb.src="img/bulb_on.png";
});

offBtn.addEventListener("click", () => {
    bulb.src="img/bulb_off.png";
});
