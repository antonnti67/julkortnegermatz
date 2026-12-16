
const knapp = document.getElementById("julknapp");
const meddelande = document.getElementById("meddelande");

knapp.addEventListener("click", function() {

    meddelande.textContent =
        "🎅 Ho ho ho! Du är fantastisk! " +
        "Jag önskar dig en magisk jul fylld med kärlek! ❤️";

    knapp.textContent = "God Jul! 🎄";

});
