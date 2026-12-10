import { initBandeau } from "./bandeau.js";

import{etatOuverture} from "./ouverture.js";

initBandeau();

async function afficherEtatouverture(){
    const response = await fetch('assets/data/horaires.json');
    if(!response.ok){
        throw new Error('erreur lors du chargement des horaires');

    }

    const donnees=await response.json();

    const zoneEtat=document.querySelector('#etat-ouverture');

    if(zoneEtat){
        const nvdate=new Date();
       const resultat= etatOuverture(nvdate,donnees)
        zoneEtat.textContent=resultat;
    }
    

}

afficherEtatouverture();
setInterval(afficherEtatouverture,60000);