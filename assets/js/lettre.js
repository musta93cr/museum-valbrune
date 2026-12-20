import { valider } from "./validation.js";

const formulaire=document.querySelector('.formulaire');

const emailnewsletter= document.querySelector('#email');

const messageErreur=document.querySelector('#messageErreur');

const messageSucces=document.querySelector('#messageSucces');

if(formulaire){formulaire.addEventListener('submit',(event)=>{
    event.preventDefault();
    messageSucces.textContent = '';

    if(!valider(emailnewsletter)){

        messageErreur.textContent='Saisissez une adresse email valide,par exemple nom@domaine.fr';
        emailnewsletter.classList.add('champ-invalide');
        emailnewsletter.setAttribute('aria-invalid','true');

    }
    else{
        messageErreur.textContent='';
        emailnewsletter.classList.remove('champ-invalide');
        emailnewsletter.removeAttribute('aria-invalid');
        messageSucces.textContent='inscription enregistré';
        emailnewsletter.value='';
    }

})}