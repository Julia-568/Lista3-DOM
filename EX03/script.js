document.getElementById("btnMostrarItem").addEventListener("click", function(){

    var primeiroItem = document.querySelector("li").textContent;
    
    document.getElementById("inputItem").value = primeiroItem;
});