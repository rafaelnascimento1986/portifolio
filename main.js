
let corActive = false;

function MudarCor() {
    const body = document.body;
    const header = document.querySelector("header");
    const textos = document.querySelectorAll(
        "p, h1, h2, h3, li, a, footer"
    );

    if (!corActive) {
        body.style.backgroundImage =
            "linear-gradient(to right, #b95d5d, #e47b35, #ffcc00)";

        header.style.backgroundColor = "#a13838";

        textos.forEach(texto => {
            texto.style.color = "black";
        });

        corActive = true;

    } else {
        body.style.backgroundImage =
            "linear-gradient(to right, rgb(49,49,228), rgb(66,66,187), rgb(92,92,182), rgb(200,200,218))";

        header.style.backgroundColor = "#3131e4";

        textos.forEach(texto => {
            texto.style.color = "white";
        });

        corActive = false;
    }
}


const box = document.getElementById("box")

box.addEventListener("mouseover", function(){
    box.style.scale=1.3;
});

box.addEventListener("mouseout", function(){
    box.style.scale=1;
});