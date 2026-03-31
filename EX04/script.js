document.getElementById("btnMostrarPrimeiro").addEventListener("click", function(){
    var primeiro = document.getElementsByTagName("li");
    document.getElementById("inputPrimeiro").value = primeiro[0].textContent;
});

document.getElementById("btnMostrarSegundo").addEventListener("click", function(){
    var segundo = document.getElementsByTagName("li");
    document.getElementById("inputSegundo").value = segundo[1].textContent;
});

document.getElementById("btnMostrarTerceiro").addEventListener("click", function(){
    var terceiro = document.getElementsByTagName("li");
    document.getElementById("inputTerceiro").value = terceiro[2].textContent;
});