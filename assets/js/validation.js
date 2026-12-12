export function valider(email){
    if(email.checkValidity()){
        return true 

    }
    else{
        return false
    }
}