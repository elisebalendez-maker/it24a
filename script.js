
// ==========================================
// ELISE BALENDEZ - PERSONAL PORTFOLIO
// JAVASCRIPT AND LEAFLET MAP
// ==========================================


// 1. INITIALIZE LEAFLET MAP

const map = L.map('map').setView([8.3680, 124.8660], 15);


// 2. ADD OPENSTREETMAP TILE LAYER

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
}).addTo(map);


// 3. LOCATION DATA


const locations = [

    {
        name: "Home Area",
        category: "Residential Area",
        coordinates: [8.3680, 124.8625],
        description: "Approximate home-area marker. Not an exact residential address.",
        image: mapImages.home
    },

    {
        name: "Northern Bukidnon State College",
        category: "Educational Institution",
        coordinates: [8.35962, 124.86808],
        description: "My college and place of learning.",
        image: mapImages.nbsc
    },

    {
        name: "Jollibee Manolo Fortich",
        category: "Restaurant",
        coordinates: [8.3678, 124.8658],
        description: "A popular fast-food restaurant in town.",
        image: mapImages.jollibee
    },

    {
        name: "Our Lady of the Immaculate Conception Church",
        category: "Church",
        coordinates: [8.3690, 124.8655],
        description: "A Catholic church in Manolo Fortich.",
        image: mapImages.church
    },

    {
        name: "Manolo Fortich Police Station",
        category: "Police Station",
        coordinates: [8.36954, 124.86806],
        description: "Local police station.",
        image: mapImages.police
    },

    {
        name: "Manolo Fortich Fire Station",
        category: "Fire Station",
        coordinates: [8.36935, 124.86795],
        description: "Local Bureau of Fire Protection station.",
        image: mapImages.fire
    },

    {
        name: "Manolo Fortich Municipal Hall",
        category: "Government Office",
        coordinates: [8.37173, 124.85643],
        description: "Municipal government center.",
        image: mapImages.municipalHall
    },

    {
        name: "Manolo Fortich Public Market",
        category: "Public Market",
        coordinates: [8.36559, 124.86474],
        description: "Local public market.",
        image: mapImages.publicMarket
    },

    {
        name: "Manolo Fortich Central Station",
        category: "Transportation",
        coordinates: [8.36628, 124.86506],
        description: "Public transportation terminal.",
        image: mapImages.centralStation
    },

    {
        name: "Manolo Fortich Gymnasium",
        category: "Sports Facility",
        coordinates: [8.36765, 124.86597],
        description: "Public sports and activity venue.",
        image: mapImages.gymnasium
    },

    {
        name: "Manolo Fortich Centennial Plaza",
        category: "Public Park",
        coordinates: [8.3680, 124.8650],
        description: "A public gathering and recreational area.",
        image: mapImages.centennialPlaza
    }

];



// 4. CREATE LOCATION MARKERS

locations.forEach(function(location) {

    const marker = L.marker(location.coordinates);

    marker.addTo(map);

   
marker.bindPopup(`
    <div class="map-popup">
        <h3>${location.name}</h3>

        ${location.image ? `
            <img src="${location.image}"
                 alt="${location.name}"
                 class="popup-image">
        ` : ""}

        <p><strong>Category:</strong> ${location.category}</p>
        <p>${location.description}</p>
    </div>
`);


});


// 5. DISPLAY ALL MARKERS IN THE MAP

const markerCoordinates = locations.map(function(location) {
    return location.coordinates;
});

const markerBounds = L.latLngBounds(markerCoordinates);

map.fitBounds(markerBounds, {
    padding: [30, 30]
});


// 6. MAP ZOOM CONTROL

map.zoomControl.setPosition('topright');


// 7. CONSOLE MESSAGE

console.log("Portfolio website loaded successfully!");
console.log("Total location markers:", locations.length);
