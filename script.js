const btn = document.querySelector('#go')
const affiche = document.querySelector('#pasw')

btn.addEventListener('click',() =>{
    const check = document.querySelectorAll('.case');
    const longueur = document.querySelector('#longueur').value;

    let banqueDeCaracteres = "";
    let resultatFinal = "";
    check.forEach(cb => {
        if(cb.checked) {
            banqueDeCaracteres += cb.value;
        }
    });
    if (banqueDeCaracteres === "") {
        affiche.textContent = "cochez au moins une case"
        return;
    }
    for (let i=0; i< longueur; i++) {
        const index = Math.floor(Math.random() * banqueDeCaracteres.length);
        resultatFinal += banqueDeCaracteres[index];
    }
    affiche.value = resultatFinal
});