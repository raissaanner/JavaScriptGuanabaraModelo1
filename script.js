function carregar(){    
var msg = window.document.getElementById('msg');
var img = window.document.getElementById('imagem');
var data = new Date();
var hora = data.getHours();
msg.innerHTML = `Agora são ${hora} horas.`;
if (hora >= 0 && hora < 12) {
    //Bom dia
    img.src = 'pexels-1.jpg';
    document.body.style.background = '#f8e4baff';
} else if (hora >= 12 && hora < 18) {
    //Boa tarde
    img.src = 'pexels-2.jpg';
    document.body.style.background = '#e08967ff';
} else {
    //Boa noite
    img.src = 'pexels-3.jpg';
    document.body.style.background = '#4b4b9bff';
}
}