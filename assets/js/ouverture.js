export function etatOuverture(date,horaires){

    const jour=date.getDay();

    let jourSuivant;

    if (jour === 6) {
        jourSuivant = 0;
    } 
    else {
        jourSuivant = jour + 1;
    }
    const dateDemain=new Date(date);
    dateDemain.setDate(dateDemain.getDate()+1);
    const moisDemain = dateDemain.getMonth() + 1;
    const numeroJourDemain = dateDemain.getDate();
    
    let moisDemainFormat;
         if (moisDemain < 10) {
            moisDemainFormat = '0' + moisDemain;
        }
        else {
            moisDemainFormat = moisDemain;
         }

    let jourDemainFormat;
        if (numeroJourDemain < 10) {
            jourDemainFormat = '0' + numeroJourDemain;
        } 
        else {
             jourDemainFormat = numeroJourDemain;
            }

const dateDemainFormat = moisDemainFormat + '-' + jourDemainFormat;
        if(horaires.fermeturesAnnuelles.includes(dateDemainFormat)){
                
                const surlendemain=new Date(date);
                surlendemain.setDate(surlendemain.getDate()+2);
                const jourSurlendemain=surlendemain.getDay();
                const horaireSurlendemain=horaires.semaine[jourSurlendemain];
                if (horaireSurlendemain.ouverture !== null) {
                    return `Fermé, réouverture ${horaireSurlendemain.jour} à ${horaireSurlendemain.ouverture}`;
                
            }
        }
    const mois=date.getMonth() + 1;
    const numeroJour=date.getDate();
    let moisFormat;
     if(mois<10){moisFormat='0'+mois}
     else{moisFormat=mois}
    let jourFormat;
     if(numeroJour<10){jourFormat='0'+numeroJour}
     else{jourFormat=numeroJour}
     const dateFormat=moisFormat + '-' + jourFormat;
     
     if(horaires.fermeturesAnnuelles.includes(dateFormat)){
        return "Fermé aujourdh'hui,réouverture demain à 10h"
     }
    const horaire=horaires.semaine[jour];
     const horaireOuverture=horaire.ouverture;
     const horaireFermeture=horaire.fermeture;

     if(horaire.ouverture===null && horaire.fermeture===null){
    return "Fermé aujourd'hui, réouverture demain à 10 h"
}

   
     const heures=date.getHours();
    const minutes=date.getMinutes();
    
    const plageOuverture=horaireOuverture.split(':');
    const heureOuverture=plageOuverture[0];
    const minuteOuverture=plageOuverture[1];
    const plageFermeture=horaireFermeture.split(':');
     const heureFermeture=plageFermeture[0];
    const minuteFermeture=plageFermeture[1];

    const ouvertureMinutes=Number(heureOuverture)*60+Number(minuteOuverture);
    const fermetureMinutes=Number(heureFermeture)*60+Number(minuteFermeture);
    const derniereEntreeMinutes=fermetureMinutes-horaires.derniereEntreeMinutes;
    const heureDerniereEntree = Math.floor(derniereEntreeMinutes / 60);
    const minuteDerniereEntree = derniereEntreeMinutes % 60;

    const heureActuelle=heures*60 + minutes

    if(heureActuelle<ouvertureMinutes){

        return "ouvre aujourd'hui à 10h"
    }
   
    else if(ouvertureMinutes<=heureActuelle && heureActuelle<=derniereEntreeMinutes){
        return `Ouvert jusqu'à ${heureFermeture} h (dernière entrée ${heureDerniereEntree} h ${minuteDerniereEntree})`

    }
    else if(derniereEntreeMinutes<heureActuelle && heureActuelle<fermetureMinutes){
        return `dernière entrée passée,fermeture à ${heureFermeture}`
    }
    else if(heureActuelle>=fermetureMinutes){
        return `Fermé, réouverture demain à ${heureOuverture} h`

    }


}

/*const horairesTest = {
    semaine: [
        { jour: "dimanche", ouverture: "10:00", fermeture: "19:00" },
        { jour: "lundi", ouverture: null, fermeture: null },
        { jour: "mardi", ouverture: "10:00", fermeture: "18:00" },
        { jour: "mercredi", ouverture: "10:00", fermeture: "18:00" },
        { jour: "jeudi", ouverture: "10:00", fermeture: "18:00" },
        { jour: "vendredi", ouverture: "10:00", fermeture: "18:00" },
        { jour: "samedi", ouverture: "10:00", fermeture: "19:00" }
    ],
    derniereEntreeMinutes: 45,
    fermeturesAnnuelles: ["01-01", "05-01", "12-25"]
};

const dateTest = new Date(2026, 11, 31, 11, 0);

console.log(etatOuverture(dateTest, horairesTest));*/

