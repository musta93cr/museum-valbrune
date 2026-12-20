const bouton =document.querySelector('[aria-controls="menu"]');
const menu =document.querySelector("#menu");
if(bouton && menu){
bouton.addEventListener('click',function(){
        menu.classList.toggle('tw:hidden');
        bouton.setAttribute("aria-expanded",!menu.classList.contains('tw:hidden'));
        // Ajoute ou modifie l'attribut aria-expanded avec une valeur booléenne (true ou false) selon l'état du menu.
})
document.addEventListener('keydown',function(event){
        if(event.key==='Escape'){
            menu.classList.add('tw:hidden')
            bouton.setAttribute("aria-expanded",!menu.classList.contains('tw:hidden'));

        }
})
}
