const expoPermanente=document.querySelector('#expoPermanente');
const expoTemporaire=document.querySelector('#expoTemporaire');
const button=document.querySelector('#mesBoutons');
const dialog=document.querySelector('#dialog');

if(expoPermanente && expoTemporaire){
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
        const buttonDialogPerm=document.createElement('button');
        buttonDialogPerm.type='button';

        carte.classList.add('card');
        buttonDialogPerm.classList.add('btnexpo');

        titre.textContent=element.titre;
        img.src=element.image.fichier;
        img.alt=element.image.alt;
        buttonDialogPerm.textContent='En savoir plus';
        
        
        carte.appendChild(titre);
        carte.appendChild(img);
        carte.appendChild(buttonDialogPerm);
        expoPermanente.appendChild(carte);

        buttonDialogPerm.addEventListener('click',function(){
            dialog.replaceChildren();

            const resume1=element.resume;
            const description1=element.description;
            const resumeModal1=document.createElement('h3');
            const descriptionModal1=document.createElement('span');
            const fermerModal1=document.createElement('button');

            fermerModal1.textContent='Fermer la fiche';
            fermerModal1.classList.add('btnexpo');

            resumeModal1.textContent=resume1;
            descriptionModal1.textContent=description1;

            dialog.appendChild(resumeModal1);
            dialog.appendChild(descriptionModal1);
            dialog.appendChild(fermerModal1);

            dialog.showModal();
            
            fermerModal1.addEventListener('click',function(){
                dialog.close();
                buttonDialogPerm.focus();
            })
        })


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
        const buttonDialogTempo=document.createElement('button');
        buttonDialogTempo.type='button';

        carte2.classList.add('card');
        buttonDialogTempo.classList.add('btnexpo');
        
        titre2.textContent=element.titre;
        buttonDialogTempo.textContent='En savoir plus';
        img.src=element.image.fichier;
        img.alt=element.image.alt;
        
        carte2.appendChild(titre2);
        carte2.appendChild(img);
        carte2.appendChild(buttonDialogTempo);
        expoTemporaire.appendChild(carte2);
        
        buttonDialogTempo.addEventListener('click',function(){
            dialog.replaceChildren();
            const resumemodal2=document.createElement('span');
            const descriptionsModal2=document.createElement('h3');
            const fermerModal2=document.createElement('button');
            const resume2=element.resume;
            const descriptions2=element.description;
            
            resumemodal2.textContent=resume2;
            descriptionsModal2.textContent=descriptions2;
            fermerModal2.textContent='Fermer la fiche';

            fermerModal2.classList.add('btnexpo');


            dialog.appendChild(resumemodal2);
            dialog.appendChild(descriptionsModal2);
            dialog.appendChild(fermerModal2);

            dialog.showModal();

            fermerModal2.addEventListener('click',function(){
                dialog.close();
                buttonDialogTempo.focus();
            })

        
                
            

        })


        
    });
    const buttonToutes=document.createElement('button');
    const buttonPermanentes=document.createElement('button');
    const buttonTemporaires=document.createElement('button');
    const compteur=document.createElement('span')

    buttonToutes.type='button';
    buttonPermanentes.type='button';
    buttonTemporaires.type='button';

   
    buttonToutes.textContent='Toutes';
    buttonPermanentes.textContent='Permanentes';
    buttonTemporaires.textContent='Temporaires';
    compteur.setAttribute('role','status');
    
   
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
}