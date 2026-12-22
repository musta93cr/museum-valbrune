import { initBandeau } from "./bandeau.js";

import{etatOuverture} from "./ouverture.js";

import'./formulaire.js'

import'./lettre.js';

import './expositions.js';

import './menu.js';

import './agenda.js';

initBandeau();

async function afficherEtatouverture()
{
    const zoneEtat=document.querySelector('#etat-ouverture');
    const pastille = document.querySelector('#pastille');
    
    
    
    
    if(!zoneEtat || !pastille)
        {return;}
            
    try{
        const response = await fetch('assets/data/horaires.json');

    if(!response.ok){
        throw new Error('erreur lors du chargement des horaires');

    }

    const donnees=await response.json();

    
    const nvdate=new Date();
       const resultat= etatOuverture(nvdate,donnees);
        zoneEtat.textContent=resultat;
    
        
        if (resultat.includes('Ouvert') || resultat.includes('entrée passée')) 
        {
            pastille.classList.remove('pastille-fermee');
            pastille.classList.add('pastille-ouverte');
        }
        
        else 
        
        {
            pastille.classList.remove('pastille-ouverte');
            pastille.classList.add('pastille-fermee');
        }
    } catch(erreur){

        zoneEtat.textContent='Impossible de charger les horaires pour le moment';

    }}

    
    



afficherEtatouverture();
setInterval(afficherEtatouverture,60000);