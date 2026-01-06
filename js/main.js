import { Elementos } from "./elementos.js";
let res = document.querySelector(".condainer")
let condatos ={
    w: new Elementos(res),
    i:new Elementos(res),
    c:new Elementos(res)
}

fetch("informações.json")
    .then(resposta => resposta.json())
    .then(info => {
        condatos.w.ajustes(info.whatsApp,info.whatsApp_img,"whatsApp")
        condatos.i.ajustes(info.instagram,info.instagram_img,"instagram")
        condatos.c.ajustes(info.cardapio,info.cardapio_img,"cardapio",false)
    })  

//const contado1 = new Contado(res,"https://wa.me/554888388173", "./img/whatsapp.png")