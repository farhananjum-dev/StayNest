const configEl = document.getElementById("mapConfig");

if (configEl && typeof mapboxgl !== "undefined") {
    const mapToken = configEl.dataset.token;
    const listingTitle = configEl.dataset.title;
    const coords = JSON.parse(configEl.dataset.coords || "[85.1376, 25.5941]");

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: coords, // [lng, lat]
        zoom: 12,
    });

    // Top-right Fullscreen button + Zoom (+ / -) controls
    map.addControl(new mapboxgl.FullscreenControl(), "top-right");
    map.addControl(
        new mapboxgl.NavigationControl({ showCompass: false }),
        "top-right",
    );

    // Red Circle Home Pin with Soft Pink Radius
    const markerEl = document.createElement("div");
    markerEl.className = "staynest-red-circle-pin";
    markerEl.innerHTML = '<i class="fa-solid fa-house"></i>';

    const popup = new mapboxgl.Popup({ offset: 32, closeButton: false })
        .setHTML(`
            <div class="p-1 text-center">
                <p class="fw-medium small mb-0">Exact location provided after booking.</p>
            </div>
        `);

    new mapboxgl.Marker({ element: markerEl, anchor: "center" })
        .setLngLat(coords)
        .setPopup(popup)
        .addTo(map);

    // Working Map Search Pill (Mapbox Geocoding API)
    const searchForm = document.getElementById("mapSearchForm");
    const searchInput = document.getElementById("mapSearchInput");

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (!query) return;

            try {
                const res = await fetch(
                    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?proximity=${coords[0]},${coords[1]}&limit=1&access_token=${mapToken}`,
                );
                const data = await res.json();

                if (data.features && data.features.length > 0) {
                    const place = data.features[0];
                    map.flyTo({
                        center: place.center,
                        zoom: 14,
                        essential: true,
                    });
                }
            } catch (err) {
                console.log("Map search error:", err);
            }
        });
    }

    // Animated Typing & Deleting Placeholder Effect for Map Search
    if (searchInput) {
        const placeholders = [
            "Find public transport...",
            "Search nearby cafes...",
            "Find things to do...",
            "Search tourist places...",
            "Find restaurants nearby...",
        ];
        
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;

        function typePlaceholder() {
            // Agar user input box me focus ya type kar raha hai toh pause rakho
            if (document.activeElement === searchInput || searchInput.value.length > 0) {
                setTimeout(typePlaceholder, 600);
                return;
            }

            const currentPhrase = placeholders[phraseIdx];

            if (!isDeleting) {
                charIdx++;
                searchInput.setAttribute("placeholder", currentPhrase.slice(0, charIdx));

                if (charIdx === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(typePlaceholder, 1400); // Poora text dikhne ka pause
                    return;
                }
                setTimeout(typePlaceholder, 65); // Typing speed
            } else {
                charIdx--;
                searchInput.setAttribute("placeholder", currentPhrase.slice(0, charIdx));

                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % placeholders.length;
                    setTimeout(typePlaceholder, 350); // Next word se pehle chhota pause
                    return;
                }
                setTimeout(typePlaceholder, 35); // Deleting speed
            }
        }

        typePlaceholder();
    }
}