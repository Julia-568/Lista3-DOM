document.getElementById("bntRemover").addEventListener("click", function(){
    let lista = document.getElementById("listaItems");

    lista.removeChild(lista.lastElementChild);
});