document.getElementById("fiche_interactif").addEventListener("submit", function(e) 
{ 
    e.preventDefault();

let test_1 = document.getElementById ("Nbre_1") .value;
let test_2 = document.getElementById ("Nbre_2") .value;
let message = document.getElementById ("msg");
let resultat = document.getElementById ("Calculez");


if (!/^\d+$/.test(test_1) || !/^\d+$/.test(test_2)){
    alert("Veuillez entrer uniquement des chiffres");
    return;
}
let Nombre_1 = Number(test_1);
let Nombre_2 = Number(test_2);

 if (Nombre_2 === 0)
{
    message.textContent = "! Un nombre ne peut pas être divisé par 0";
 return;
}
 

let  somme = Nombre_1 + Nombre_2;
let différence = Nombre_1 - Nombre_2;
let  produit = Nombre_1 * Nombre_2;
let quotient = Nombre_1 / Nombre_2;

message.textContent = `Différence= ${différence}, Produit= ${produit}, Quotient= ${quotient}, Somme= ${somme}`;



});