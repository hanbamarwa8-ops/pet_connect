// Animals data
const animals = [
    {
        id: 1,
        name: "Titou",
        type: "Cat",
        age: "2 years",
        gender: "Female",
        city: "Tunis",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800"
    },
    {
        id: 2,
        name: "Rex",
        type: "Dog",
        age: "3 years",
        gender: "Male",
        city: "Sousse",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800"
    },
    {
        id: 3,
        name: "Tata",
        type: "Cat",
        age: "1 year",
        gender: "Male",
        city: "Tunis",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800"
    },
    {
        id: 4,
        name: "Rocky",
        type: "Dog",
        age: "4 years",
        gender: "Male",
        city: "Sfax",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800"
    },
    {
        id: 5,
        name: "Bella",
        type: "Dog",
        age: "2 years",
        gender: "Female",
        city: "Monastir",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800"
    },
    {
        id: 6,
        name: "Nola",
        type: "Cat",
        age: "6 months",
        gender: "Female",
        city: "Sousse",
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=800"
    }
];

// Display animals only on pages containing the animals container.
const animalsContainer = document.getElementById("animals-container");

if (animalsContainer) {
    let displayedAnimals = animals;

    // Show only the first 3 animals on the home page.
    if (
        window.location.pathname.endsWith("index.html") ||
        window.location.pathname.endsWith("/")
    ) {
        displayedAnimals = animals.slice(0, 3);
    }

    displayedAnimals.forEach(animal => {
        animalsContainer.innerHTML += `
            <article class="animal-card">
                <img src="${animal.image}" alt="${animal.name}">

                <div class="animal-card-content">
                    <span class="animal-type">${animal.type}</span>
                    <h3>${animal.name}</h3>
                    <p>${animal.age} · ${animal.gender}</p>
                    <p class="animal-city">${animal.city}</p>

                    <a href="#adoption-form" class="btn adopt-btn">
                        Adopt
                    </a>
                </div>
            </article>
        `;
    });
}
