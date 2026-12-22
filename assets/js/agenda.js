
const agendaFiltre=document.querySelector("#agendaFiltres");
const agendaAccordion=document.querySelector('#agendaAccordion');

try{
    async function agenda() {
        const response=await fetch('assets/data/agenda.json')
        if(!response.ok){
            throw new Error("erreur de chargement");
            
        }
        const donnees=await response.json();
        const aujourdhui= new Date();
        const datefutures=donnees.filter(element=>{
            const dateAgenda=new Date(element.date);
            
            return dateAgenda>=aujourdhui;

            
    })
    const eventMois={}
    datefutures.forEach(element => {
        const date=new Date( element.date)
        const mois =date.getMonth();
        const annee =date.getFullYear();
        const cleDate=`${mois},${annee}`
        if(cleDate in eventMois){
            
            eventMois[cleDate].push(element);
        }
        else{
                 eventMois[cleDate]=[];
            eventMois[cleDate].push(element);
        }
    })
    const cartes=[]
    for(const cle in eventMois){
        const partie=cle.split(",");
        const partieMois=partie[0];
        const partieAnnee=partie[1];
        const date2=new Date(partieAnnee,partieMois);
        const formatMois=new Intl.DateTimeFormat('fr-FR',{
            month:'long',
            year:'numeric'
            
        })
        const nomMois=formatMois.format(date2);
       
        const details=document.createElement('details')
        const summaryMois=document.createElement('summary');
        const event=document.createElement('div')
        
        
        details.classList.add("tw:p-2", "tw:m-2", "tw:group", "tw:border-2",  "tw:rounded-2xl");
        summaryMois.classList.add("tw:cursor-pointer", "tw:font-bold", "tw:after:content-['+']", "tw:after:float-right", "tw:after:ml-2", "tw:group-open:after:content-['-']")
        
        summaryMois.textContent=nomMois;
        

        agendaAccordion.appendChild(details)

        details.appendChild(summaryMois);
        details.appendChild(event);
        //console.log(details)
        eventMois[cle].forEach(element => { 
            //console.log(element);

            const Atelier=new Date(element.date);
            const formatAtelier=new Intl.DateTimeFormat('fr-FR',{
                weekday:'short',
                day:'numeric',
                month:'short'
            });
            const jourAtelier=formatAtelier.format(Atelier);
            const heureAtelier=Atelier.getHours();
            const minutesAtelier=Atelier.getMinutes().toString().padStart(2, '0');
            const heureComplet=`${jourAtelier}${heureAtelier}h${minutesAtelier}`;
            const heurecarte=document.createElement('div');

            const carte=document.createElement('div');
            const dateColonne = document.createElement('div');
            const titreColonne = document.createElement('div');
            const infosColonne = document.createElement('div');
            carte.setAttribute('dataPublic', element.public);
            const titre=document.createElement('div');
            const type=document.createElement('div');
            const publicmusee=document.createElement('div');
            const age=document.createElement('div');
            const tarif=document.createElement('div');
           
            carte.classList.add("d-flex",  "flex-column", "flex-lg-row", "tw:border", "tw:rounded-2xl", "tw:p-2", "tw:m-2")
            dateColonne.classList.add('agenda-colonne')
            titreColonne.classList.add('agenda-colonne','tw:font-bold')
            infosColonne.classList.add('agenda-colonne','tw:flex','tw:justify-between','tw:items-center',)
            publicmusee.classList.add('badge','tw:self-start');
            tarif.classList.add('tw:mr-auto','tw:ml-auto',);

            titre.textContent=element.titre;
            type.textContent=element.type;
            publicmusee.textContent=element.public;
            age.textContent=element.age;
            tarif.textContent=element.tarif;
            heurecarte.textContent=heureComplet;


            carte.appendChild(dateColonne);
            dateColonne.appendChild(heurecarte);
            carte.appendChild(titreColonne);
            titreColonne.appendChild(titre);
            carte.appendChild(infosColonne);
            //carte.appendChild(type);
            infosColonne.appendChild(publicmusee);
            infosColonne.appendChild(tarif);
           // carte.appendChild(age);
            event.appendChild(carte);
            cartes.push(carte);



            
        });   

    };

 const btnEnfant=document.createElement('button') 
 const btnAdulte=document.createElement('button') 
 const btnToutpublic=document.createElement('button') 

 btnEnfant.textContent='Enfants';
 btnAdulte.textContent='Adulte';
 btnToutpublic.textContent='Tout Public';

 agendaFiltre.appendChild(btnEnfant);
 agendaFiltre.appendChild(btnAdulte);
 agendaFiltre.appendChild(btnToutpublic);
 const filtreEnregistre=sessionStorage.getItem('filtre')
 //console.log(filtreEnregistre);
 
 btnEnfant.addEventListener('click',function(){
    cartes.forEach(element=> {

        const publicfiltre=element.getAttribute('dataPublic')
        if(publicfiltre==='enfants'){
            element.style.display='block';

        }
        else{
            element.style.display='none'
        }

    })
    sessionStorage.setItem('filtre', 'enfants');
   
})
btnAdulte.addEventListener('click',function(){
    cartes.forEach(element=> {

        const publicfiltre2=element.getAttribute('dataPublic')
        if(publicfiltre2==='adultes'){
            element.style.display='block';

        }
        else{
            element.style.display='none'
        }
        
    
    })
   sessionStorage.setItem('filtre', 'adultes');
})
btnToutpublic.addEventListener('click',function(){
    cartes.forEach(element=> {

      
            element.style.display='block';

        
    
    })
   sessionStorage.setItem('filtre', 'tout-public');
})

if(filtreEnregistre==='enfants'){
    btnEnfant.click();
 }
 else if(filtreEnregistre==='adultes'){
    btnAdulte.click();
 }
 else if(filtreEnregistre==='tout-public'){
    btnToutpublic.click()
 }

        
    }agenda();
}
catch(erreur){console.log(erreur);}







