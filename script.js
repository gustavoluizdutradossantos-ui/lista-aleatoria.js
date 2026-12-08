//--------------------função para gerar as listas com Randnum
function tem(lista=[],num=0){
    let te=Boolean;
    te=0;
    for(let i=0;i<lista.length;i++){
        if(lista[i]==num){
            te=1;
        }
    }
    return te;
 }
 function lista(max=0,quant=0){
    if(max<quant){return [null];}
    const randomInt = (min) => Math.floor(Math.random() * (max - min + 1)) + min;
    let lista=[];
    while(lista.length<quant){
        let numero=randomInt(1,max)
        if(!tem(lista,numero)){
            lista.push(numero);
        }

    }
    return lista;
 }
 function Vlista(max=0,quant=0,vezes=0){
    let list=[]
    for(let i=0;i<vezes;i++){
        let listar=lista(max,quant);
        list.push(listar);
    }
    return list;
 }
//--------pega os elementos-------
let pagina=document.getRootNode().childNodes[1].childNodes[2].childNodes;
let i_filhos=[3,7,11,17,19,23,21]//objects
let i_f_f=[1,5]//botoes

pagina[i_filhos[0]].childNodes[i_f_f[0]].addEventListener("click",add)
pagina[i_filhos[0]].childNodes[i_f_f[1]].addEventListener("click",sub)


pagina[i_filhos[1]].childNodes[i_f_f[0]].addEventListener("click",add)
pagina[i_filhos[1]].childNodes[i_f_f[1]].addEventListener("click",sub)

pagina[i_filhos[2]].childNodes[i_f_f[0]].addEventListener("click",add)
pagina[i_filhos[2]].childNodes[i_f_f[1]].addEventListener("click",sub)

pagina[i_filhos[5]].addEventListener("click",copy)


pagina[i_filhos[3]].addEventListener("click",final)
//------------------função para pegar as informações----------
let maximo=0;
let qunt=0;
let vezes=1;
function add(event){
    switch(event.target.id){
        case "adiconar":
            maximo++;
            pagina[i_filhos[0]].childNodes[3].textContent=maximo;
            break;
        case "adiconar1":
            qunt++;
            pagina[i_filhos[1]].childNodes[3].textContent=qunt;
            break;
        case "adiconar2":
            vezes++;
            pagina[i_filhos[2]].childNodes[3].textContent=vezes;
            break;
    }   
};
function sub(event){
        switch(event.target.id){
        case "diminuir":
            if(maximo>0){
            maximo--;
            pagina[i_filhos[0]].childNodes[3].textContent=maximo;
            }
            break;
        case "diminuir1":
            if(qunt>0){
            qunt--;
            pagina[i_filhos[1]].childNodes[3].textContent=qunt;
            }
            break;
        case "diminuir2":
            if(vezes>1){
            vezes--;
            pagina[i_filhos[2]].childNodes[3].textContent=vezes;
            }
            break;
    }   
};
let arrays=[];
function final(){
    if(maximo<qunt){return 0;}
    let elemento=pagina[i_filhos[4]];
    let texto="";
    
    if(vezes==1){
    arrays=lista(maximo,qunt);
        texto="[";
        for(let i=0;i<arrays.length;i++){
            texto=texto+arrays[i].toString();
            if(i!=arrays.length-1){texto=texto+","}
        }
        texto=texto+"]"
    }
    else{
    arrays=Vlista(maximo,qunt,vezes);
    for(let o=0;o<arrays.length;o++){
       texto=texto+"\n\n"+o.toString()+":"
        let ma=arrays[o].length
        texto=texto+"["
        for(let i=0;i<ma;i++){
            texto=texto+arrays[o][i].toString();
            if(i!=ma-1){texto=texto+","}
        }
        texto=texto+"]"
    }
    }
    elemento.textContent="Array:"+texto;

    tjson=JSON.stringify(arrays)
    console.log(tjson)
}
let tjson="";
let mudou=0;
function copy(){
    try {

if(arrays.length>0){

        navigator.clipboard.writeText(tjson);
        pagina[i_filhos[6]].textContent="Json:"+tjson;
        pagina[i_filhos[5]].textContent="copiado";
        setTimeout(()=>{
            pagina[i_filhos[5]].textContent="copie"
        },400)

}
eles{

pagina[i_filhos[5]].textContent="error 404:list ";
        setTimeout(()=>{
            pagina[i_filhos[5]].textContent="copie"
        },400)
}

    }
    catch(erro)
    {
        console.log(erro)
    }
}
