
const expoPermanente=document.querySelector('#expoPermanente');
const expoTemporaire=document.querySelector('#expoTemporaire');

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
}catch(erreur){expoPermanente.textContent='Erreur lors du chargement des expositions. Veuillez réessayer plus tard.'
                expoTemporaire.textContent='Erreur lors du chargement des expositions. Veuillez réessayer plus tard.'
};}

expositions();