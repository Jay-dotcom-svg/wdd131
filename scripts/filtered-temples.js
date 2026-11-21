const temples = [
{
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    yearDedicated: 2005,
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg",
},

{
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    yearDedicated: 1888,
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg",
},

{
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    yearDedicated: 2015,
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg",
},

{
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    yearDedicated: 2020,
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg",
},

{
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    yearDedicated: 1974,
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg",
},

{
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    yearDedicated: 1986,
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg",

},

{
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    yearDedicated: 1983,
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg",
},

{
    templeName: "Accra Ghana",
    location: "Accra, Ghana",
    dedicated: "2004, January, 11",
    yearDedicated: 2004,
    area: 17500,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg",
    },
{
    templeName: "Buenos Aires Argentina",
    location: "Buenos Aires, Argentina",
    dedicated: "1986, January, 17-19",
    yearDedicated: 1986,
    area: 30659,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/buenos-aires-argentina-temple/buenos-aires-argentina-temple-4087-main.jpg",
},

{
    templeName: "Hong Kong China",
    location: "Hong Kong, China",
    dedicated: "1996, May, 26-27",
    yearDedicated: 1996,
    area: 51921,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/hong-kong-china-temple/hong-kong-china-temple-28125-main.jpg",
},

{
    templeName: "St. Paul Minnesota",
    location: "St. Paul, Oakdale, Minnesota",
    dedicated: "2000, January, 9",
    yearDedicated: 2000,
    area: 51921,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/st.-paul-minnesota-temple/st.-paul-minnesota-temple-64065-main.jpg",
},
{
    templeName: "Oklahoma City Oklahoma",
    location: "Oklahoma City, Oklahoma",
    dedicated: "2000, July, 30",
    yearDedicated: 2000,
    area: 10890,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/oklahoma-city-oklahoma-temple/oklahoma-city-oklahoma-temple-55657-main.jpg",
}
];

const templeCards = document.querySelector(".temple-cards");

function displayTemples(templeList) {
    templeCards.innerHTML = "";

    templeList.forEach((temple) => {
    const card = document.createElement("section");
    card.classList.add("temple-card");

    card.innerHTML = `
    <h2>${temple.templeName}</h2>
    <p><strong>Location:</strong> ${temple.location}</p>
    <p><strong>Dedicated:</strong> ${temple.dedicated}</p>
    <p><strong>Size:</strong> ${temple.area.toLocaleString()} sq ft</p>
    <img src="${temple.imageUrl}"
        alt="${temple.templeName}"
        loading="lazy">
    `;

    templeCards.appendChild(card);
    });
}

function filterTemples(filter) {
    let filteredTemples = temples;

    if (filter === "old") {
    filteredTemples = temples.filter((temple) => temple.yearDedicated < 1900);
    } else if (filter === "new") {
    filteredTemples = temples.filter((temple) => temple.yearDedicated > 2000);
    } else if (filter === "large") {
    filteredTemples = temples.filter((temple) => temple.area > 90000);
    } else if (filter === "small") {
    filteredTemples = temples.filter((temple) => temple.area < 10000);
    }

    displayTemples(filteredTemples);
}

document.querySelectorAll("#nav-menu a").forEach((link) => {
    link.addEventListener("click", (event) => {
    event.preventDefault();
    filterTemples(link.dataset.filter);
    });
});

displayTemples(temples);

const currentYear = new Date().getFullYear();

document.getElementById("currentYear").textContent = currentYear;

const lastModified = document.lastModified;

document.getElementById("lastModified").textContent =
"Last Modification: " + lastModified;