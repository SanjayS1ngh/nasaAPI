let form = document.getElementById("search-form");
let searchInput = document.getElementById("search-input");

let imageContainer =
    document.getElementById("current-image-container");

let searchHistory =
    document.getElementById("search-history");

let API_KEY = "qLMf9Q0o8kCbQcFaZ1n2xuDAq8IrpxSXPV1Rk9ko";

async function getCurrImage() {
    let currentDate = new Date().toISOString().split("T")[0];
    try {
        let res = await fetch(`https://api.nasa.gov/planetary/apod?date=${currentDate}&api_key=${API_KEY}`)
        if (!res.ok) {
            throw new Error("Failed to fetch NASA data")
        }
        let data = await res.json();
        displayImage(data);

    }
    catch (err) {
        console.log(err.message);
        imageContainer.innerHTML = `<p>${err.message}</p>`;
    }
}
function displayImage(data) {
    imageContainer.innerHTML = `
     <h2>${data.title}</h2>

        <p>
            <strong>Date:</strong> ${data.date}
        </p>

        <img src="${data.url}" alt="${data.title}">

        <p>
            ${data.explanation}
        </p>`
}
getCurrImage();

async function getImageOfTheDay(date) {
    try {
        let res = await fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${API_KEY}`)
        if (!res.ok) {
            throw new Error("Failed to fetch NASA data")
        }
        let data = await res.json();
        displayImage(data);
        saveSearch(date);
        addToHistory();
    }
    catch (err) {
        console.log(err.message);
        imageContainer.innerHTML = `<p>${err.message}</p>`;
    }

}
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    if (!searches.includes(date)) {
        searches.push(date);
    }
    localStorage.setItem("searches", JSON.stringify(searches));

}
function addToHistory() {
    searchHistory.innerHTML = "";
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    searches.forEach((date) => {
        let li = document.createElement("li");
        li.innerText = date;
        li.addEventListener("click", () => {
            getImageOfTheDay(date);
        })
        searchHistory.appendChild(li);

    })
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let date = searchInput.value;
    if (date == "") {
        alert("please select a date");
        return;
    }
    getImageOfTheDay(date);


})