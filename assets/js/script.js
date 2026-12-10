let textoTecla = document.querySelector(".teclas");
let textoStatus = document.querySelector(".status");

let ultimaTecla = "";

// Tecla pressionada
document.addEventListener("keydown", function(event) {
    textoTecla.textContent = event.key;

    ultimaTecla = event.key;
    
    textoStatus.textContent = `Última tecla ativa: ${ultimaTecla}`;
});

// Tecla solta
document.addEventListener("keyup", function(event) {
    textoTecla.textContent = "PRESSIONE UMA TECLA";
});