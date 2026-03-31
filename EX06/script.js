document.getElementById("btnMostrarAviso1").addEventListener("click", function(){
    let aviso = document.getElementsByClassName("aviso1")[0].textContent;
    document.getElementById("inputAviso1").value = aviso;
});

document.getElementById("btnMostrarAviso2").addEventListener("click", function(){
    let aviso = document.getElementsByClassName("aviso2")[0].textContent;
    document.getElementById("inputAviso2").value = aviso;
});