document.getElementById("btnMostrarDisciplina1").addEventListener("click", function(){
    var primeiro = document.getElementsByTagName("li");
    document.getElementById("inputPrimeiro").value = primeiro[0].textContent;
});

document.getElementById("btnMostrarDisciplina2").addEventListener("click", function(){
    var segundo = document.getElementsByTagName("li");
    document.getElementById("inputSegundo").value = segundo[1].textContent;
});

document.getElementById("btnMostrarDisciplina3").addEventListener("click", function(){
    var terceiro = document.getElementsByTagName("li");
    document.getElementById("inputTerceiro").value = terceiro[2].textContent;
});

document.getElementById("btnMostrarTodasDisciplina").addEventListener('click', function(){
var todosItens=document.querySelectorAll('li');
var texto=[];
todosItens.forEach(function(item) {
texto.push(item.textContent);
})
document.getElementById(inputTodas).value=texto.join (',');
});
