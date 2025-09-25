// Load Villas from JSON
fetch("villas.json")
  .then(response => response.json())
  .then(data => {
    const villaList = document.getElementById("villa-list");

    data.forEach(villa => {
      const card = document.createElement("div");
      card.classList.add("villa-card");

      card.innerHTML = `
        <img src="${villa.image}" alt="${villa.name}">
        <h3>${villa.name}</h3>
        <p><strong>Location:</strong> ${villa.location}</p>
        <p><strong>Price:</strong> ${villa.price}</p>
        <p>${villa.description}</p>
      `;

      villaList.appendChild(card);
    });
  })
  .catch(error => console.error("Error loading villas:", error));
