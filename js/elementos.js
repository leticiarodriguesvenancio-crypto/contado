export class Elementos{
    constructor(container){
        this.container = container
        this.div = this.criaElementos("div")
        this.a = this.criaElementos("a")
        this.img = this.criaElementos("img")
    }

    criaElementos(el){
        return document.createElement(el)
    }

    organizar(temImg){
        this.container.appendChild(this.div)
        if(temImg){
            this.div.appendChild(this.img)
        }
        this.div.appendChild(this.a)
    }

    ajustes(url,img,texto, temImg = true){
        this.organizar(temImg)
        this.a.href = url
        this.a.textContent = texto
        if(temImg){
            this.img.src = img
        }
    }
}



//src,href