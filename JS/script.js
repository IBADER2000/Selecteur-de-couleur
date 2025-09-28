const rougeEl = document.getElementById("rouge") ;
const vertEl = document.getElementById("vert");
const bleuEl = document.getElementById("bleu");
const decEl = document.getElementById("dec");
const hexEl = document.getElementById("hex");
const panelEl = document.getElementById("panel") ;

//calcul des couleur
const calculColor = function (){
    let rouge ;
    let vert ;
    let bleu ;
    if (decEl.checked){
        rouge = parseInt(rougeEl.value) ;
        vert = parseInt(vertEl.value) ;
        bleu = parseInt(bleuEl.value) ;
    }else {
        rouge = parseInt(rougeEl.value , 16) ;
        vert = parseInt(vertEl.value , 16) ;
        bleu = parseInt(bleuEl.value , 16) ;
    }

    if (rouge < 0 || rouge > 255 || isNaN(rouge)
    ||vert < 0 || vert > 255 || isNaN(vert)
    ||bleu < 0 || bleu > 255 || isNaN(bleu)){
        panelEl.innerHTML = "la veleur doit etre comprise entre 0 et 255" ;
        panelEl.style.backgroundColor = "white" ;
    }else {
        panelEl.innerHTML = "" ;
        panelEl.style.backgroundColor = `rgb(${rouge} , ${vert} , ${bleu})`;
    }
}


const toggleDecToHex = function (){
    if (decEl.checked){
        rougeEl.value = parseInt(rougeEl.value , 16) ;
        vertEl.value = parseInt(vertEl.value , 16) ;
        bleuEl.value = parseInt(bleuEl.value , 16) ;
    }else{
        let tmp = parseInt(rougeEl.value)
        rougeEl.value = tmp.toString(16) ;
        tmp = parseInt(vertEl.value)
        vertEl.value = tmp.toString(16) ;
        tmp = parseInt(bleuEl.value) ;
        bleuEl.value = tmp.toString(16) ;
    }
}

rougeEl.addEventListener("keyup" , calculColor);
vertEl.addEventListener("keyup" , calculColor);
bleuEl.addEventListener("keyup" , calculColor);

rougeEl.addEventListener("change" , calculColor);
vertEl.addEventListener("change" , calculColor);
bleuEl.addEventListener("change" , calculColor);

decEl.addEventListener("change" , toggleDecToHex) ;
hexEl.addEventListener("change" , toggleDecToHex) ;

calculColor() ;