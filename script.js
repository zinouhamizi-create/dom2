// On attend que le DOM soit entièrement chargé avant d'exécuter le script
document.addEventListener("DOMContentLoaded", function() {

    // 1. Sélectionner les éléments
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // 2. Fonction pour générer une couleur aléatoire
    function getRandomColor() {
        // Les caractères possibles dans un code hexadécimal (0-9 et A-F)
        const letters = '0123456789ABCDEF';
        let color = '#';
        
        // On boucle 6 fois pour choisir 6 caractères au hasard
        for (let i = 0; i < 6; i++) {
            // Math.random() donne un chiffre entre 0 et 1
            // On multiplie par 16 et on arrondit (floor) pour avoir un index entre 0 et 15
            color += letters[Math.floor(Math.random() * 16)];
        }
        
        return color; // Retourne par exemple "#A3F210"
    }

    // 3. Ajouter l'écouteur d'événement sur le bouton
    changeColorBtn.addEventListener("click", function() {
        // On appelle la fonction pour avoir une nouvelle couleur
        const newColor = getRandomColor();
        
        // On change la couleur d'arrière-plan de la boîte
        colorBox.style.backgroundColor = newColor;
        
        // (Optionnel) On peut aussi afficher le code couleur dans la console
        console.log("Nouvelle couleur générée : " + newColor);
    });

});