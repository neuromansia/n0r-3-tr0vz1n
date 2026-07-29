const entrada = document.getElementById("entrada");
const saida = document.getElementById("saida");
const converter = document.getElementById("converter");
const copiar = document.getElementById("copiar");

converter.addEventListener("click", () => {

    let texto = entrada.value.toUpperCase();

    texto = texto
        .replace(/O/g, "0")
        .replace(/E/g, "3")
        .replace(/A/g, "4")
        .replace(/I/g, "1")
        .replace(/S/g, "5")
        .replace(/U/g, "V");

    saida.value = texto;
});

copiar.addEventListener("click", async () => {
    if (saida.value.trim() === "") return;

    await navigator.clipboard.writeText(saida.value);

    copiar.textContent = "Copiado!";

    setTimeout(() => {
        copiar.textContent = "Copiar";
    }, 1500);
});