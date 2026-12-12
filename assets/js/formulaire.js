import { valider } from "./validation.js";

const prenom =document.querySelector('#prenom');
const form=document.querySelector(".form");
const nom=document.querySelector("#nom");
const email=document.querySelector('#email');
const telephone=document.querySelector('#telephone');
const objet=document.querySelector('#objet');
const message=document.querySelector('#message');
const conditionFormulaire=document.querySelector('#conditionFormulaire');
const envoyer=document.querySelector('#envoyer');
const messsagesucces=document.querySelector('#messagesucces');
const erreur1=document.querySelector('#erreur1');
const erreur2=document.querySelector('#erreur2');
const erreur3=document.querySelector('#erreur3');
const erreur4=document.querySelector('#erreur4');
const longueurmessage=document.querySelector('#longueurmessage')
const compteur=document.querySelector('#compteur');

if (form){form.addEventListener('submit',function(event){
    event.preventDefault()
    const valeurNom=nom.value.trim();
    const valeurPrenom=prenom.value.trim();
    const valeurMail=email.value.trim();
    const emailValide = valider(email);
    const valeurTel=telephone.value.trim();
    const valeurobjet=objet.value;
    const valeurmessage=message.value;
    const valeurCondition=conditionFormulaire.checked;

    if(form.checkValidity() && valeurmessage.length<=500 ){
        
        erreur1.textContent = '';
        erreur2.textContent = '';
        erreur3.textContent = '';
        erreur4.textContent = '';
        nom.classList.remove('champ-invalide');
        email.classList.remove('champ-invalide');
        message.classList.remove('champ-invalide');
        conditionFormulaire.classList.remove('champ-invalide');
        // On vide les anciens messages et class champinvalid d'erreur lorsque le formulaire est valide
        // car les blocs else qui les effacent individuellement ne sont exécutés
        // que lorsque le formulaire est invalide étant donné ces else sont dans le else
        // du cas où le formulaire est invalide

        form.reset();


        messsagesucces.textContent="Merci,votre message a bien été préparé.Ce site d'xercice ne l'envoie à personne."
        messsagesucces.classList.add('messagesuccesColor');

    }

else{
        let focus=false;
        if(valeurNom===''){
            erreur1.textContent='Ce champ est obligatoire';
            nom.classList.add('champ-invalide');
            if (!focus) {
                nom.focus();
                focus = true;
                }
            nom.setAttribute('aria-invalid','true') //ajoute attribut invalid aria avec la valeur true 


        }
        else{
            erreur1.textContent=''
            nom.removeAttribute('aria-invalid')
            nom.classList.remove('champ-invalide');
        }
         if(!emailValide){
            erreur2.textContent='Saisissez une adresse mail valide,par exemple nom@domaine.fr';
            email.classList.add('champ-invalide');
            if (!focus) {
                email.focus();
                focus = true;
                // avec cette methode on donne le focus uniquement au premier champ invalide.
                // Au départ, on met focus vaut false et avec ceci !focus vaut donc true et le bloc s'exécute.
                // Après avoir donné le focus au premier champ, on passe focus à true.
                // Pour les champs suivants, !focus vaut false : le bloc ne s'exécute pas.
                // ainsi seul le premier champ invalide reçoit le focus,
                // même si plusieurs champs sont incorrects.
                }
                email.setAttribute('aria-invalid','true')

        }
        else{
            erreur2.textContent=''
            email.removeAttribute('aria-invalid')
            email.classList.remove('champ-invalide');
        }
         if(valeurmessage===''){
            erreur3.textContent='remplir le message';
            message.classList.add('champ-invalide');
             if (!focus) {
                message.focus();
                focus = true;
                }
            message.setAttribute('aria-invalid','true')
        }
        else if(valeurmessage.length>800){

            longueurmessage.textContent='Votre message dépasse la longueur autorisée.'
            message.classList.add('champ-invalide');
            if (!focus) {
                message.focus();
                focus = true;
                }
            message.setAttribute('aria-invalid','true');

        }
        else{
            erreur3.textContent='';
            longueurmessage.textContent='';
            message.removeAttribute('aria-invalid')
            message.classList.remove('champ-invalide');
        }
        if(valeurCondition===false){
            erreur4.textContent='acceptez les conditions';
            conditionFormulaire.classList.add('champ-invalide');
             if (!focus) {
                conditionFormulaire.focus();
                focus = true;
                }
             conditionFormulaire.setAttribute('aria-invalid','true')

        }
        else{
            erreur4.textContent=''
            conditionFormulaire.removeAttribute('aria-invalid')
            conditionFormulaire.classList.remove('champ-invalide');
        }
        
            
            console.log('invalide')
        
        
    }
   
})}

if(message){message.addEventListener('input', function() {
    const caractèresSaisis=message.value.length;
    const caractèresRestants=800-caractèresSaisis;

    compteur.textContent= `${message.value.length}  /800 caractères.`
    if(caractèresRestants<=50){
        compteur.classList.add('couleurMoins50caractères');
    }
    else{
        compteur.classList.remove('couleurMoins50caractères');
    }

})};

