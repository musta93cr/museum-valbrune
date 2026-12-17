

const expoPermanente=document.querySelector('#expoPermanente');
const expoTemporaire=document.querySelector('#expoTemporaire');
const button=document.querySelector('#mesBoutons');

expoPermanente.textContent='Chargement des expositions...';
expoTemporaire.textContent='Chargement des expositions...';

async function expositions() {


    try{const donnees=await fetch('assets/data/expositions.json');
    if(!donnees.ok){
        throw new Error('erreur chargement');
    }
    const data =await donnees.json();
    expoPermanente.textContent='';
    expoTemporaire.textContent='';

    const resultatPermanent=data.filter(element=>element.type==='permanente');
    resultatPermanent.forEach(element => {
        const carte =document.createElement('div');
        const titre =document.createElement('h2');
        const img =document.createElement('img');
        carte.classList.add('card');
        titre.textContent=element.titre;
    
        img.src=element.image.fichier;
        img.alt=element.image.alt;
        carte.appendChild(titre);
        carte.appendChild(img);
        expoPermanente.appendChild(carte);
    });

    
    const resultatTemporaire=data.filter(element=>element.type==='temporaire');
    const ordreAffichage=resultatTemporaire.sort((a,b)=>{
        const date1=new Date(a.fin);
        const date2=new Date(b.fin);
        return date1-date2;
        })
    ordreAffichage.forEach(element=>{
        const carte2=document.createElement('div')
        const titre2=document.createElement('h2');
        const img=document.createElement('img');
        carte2.classList.add('card');
        titre2.textContent=element.titre;
        img.src=element.image.fichier;
        img.alt=element.image.alt;
        carte2.appendChild(titre2);
        carte2.appendChild(img);
        expoTemporaire.appendChild(carte2);



        
    });
    const buttonToutes=document.createElement('button');
    const buttonPermanentes=document.createElement('button');
    const buttonTemporaires=document.createElement('button');
    const compteur=document.createElement('span')
   
    buttonToutes.textContent='Toutes';
    buttonPermanentes.textContent='Permanentes';
    buttonTemporaires.textContent='Temporaires';
    
   
    buttonToutes.id='btnToutes';
    buttonPermanentes.id='btnPermanentes';
    buttonTemporaires.id='btnTemporaires';
    
    
    buttonToutes.textContent='Toutes';
    buttonPermanentes.textContent='Permanentes';
    buttonTemporaires.textContent='Temporaires';
    compteur.textContent=data.length;

    buttonToutes.classList.add('btnexpo');
    buttonPermanentes.classList.add('btnexpo');
    buttonTemporaires.classList.add('btnexpo');
    compteur.classList.add('btnexpo');
    

    button.appendChild(buttonToutes);
    button.appendChild(buttonPermanentes);
    button.appendChild(buttonTemporaires);
    button.appendChild(compteur);

    buttonToutes.addEventListener('click',()=>{
        expoPermanente.style.display='block';
        expoTemporaire.style.display='block';
        
        compteur.textContent=data.length;

        buttonToutes.setAttribute('aria-pressed','true');
        buttonPermanentes.setAttribute('aria-pressed','false');
        buttonTemporaires.setAttribute('aria-pressed','false');


        buttonToutes.classList.add('btnexpo-actif');
        buttonPermanentes.classList.remove('btnexpo-actif');
        buttonTemporaires.classList.remove('btnexpo-actif');

    });

    buttonPermanentes.addEventListener('click',()=>{
       
        expoPermanente.style.display='block'
        expoTemporaire.style.display='none';
       
        compteur.textContent=resultatPermanent.length;

        buttonPermanentes.setAttribute('aria-pressed','true');
        buttonToutes.setAttribute('aria-pressed','false');
        buttonTemporaires.setAttribute('aria-pressed','false');

        buttonPermanentes.classList.add('btnexpo-actif');
        buttonTemporaires.classList.remove('btnexpo-actif');
        buttonToutes.classList.remove('btnexpo-actif');



    });

    buttonTemporaires.addEventListener('click',()=>{
        
        expoTemporaire.style.display='block';
        expoPermanente.style.display='none';
      
        compteur.textContent=resultatTemporaire.length;

        buttonTemporaires.setAttribute('aria-pressed','true'); 
        buttonToutes.setAttribute('aria-pressed','false');
        buttonPermanentes.setAttribute('aria-pressed','false');

        buttonTemporaires.classList.add('btnexpo-actif');
        buttonToutes.classList.remove('btnexpo-actif');
        buttonPermanentes.classList.remove('btnexpo-actif');


    });






}catch(erreur){expoPermanente.textContent='Erreur lors du chargement des expositions. Veuillez réessayer plus tard.'
                expoTemporaire.textContent='Erreur lors du chargement des expositions. Veuillez réessayer plus tard.'
};}

expositions();