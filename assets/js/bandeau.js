export function initBandeau(){const bandeau=document.querySelector('.alert');
const boutonFermer=document.querySelector('.btn-close');

if(bandeau && boutonFermer){
boutonFermer.addEventListener('click',()=>{
bandeau.hidden=true;
sessionStorage.setItem('messageInfo','fermeture');
})

const etat=sessionStorage.getItem('messageInfo');
if(etat==='fermeture'){
    bandeau.hidden=true
}
else{
    bandeau.hidden=false;
}}}
