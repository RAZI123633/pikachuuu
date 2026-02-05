async function fetchData() {
    try {
        const pokemonName = document
            .getElementById("pokemonName")
            .value
            .toLowerCase();

        if (!pokemonName) {
            alert("Pokémon name likho!");
            return;
        }

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
        );

        if (!response.ok) {
            throw new Error("Pokémon not found");
        }

        const data = await response.json();
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = data.sprites.front_default;
        imgElement.style.display = "block";

    } catch (error) {
        alert(error.message);
    }
}
