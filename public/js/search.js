document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.getElementById("snSearchWrapper");
    const pill = document.getElementById("snSearchForm");
    if (!wrapper || !pill) return;

    const segments = wrapper.querySelectorAll(".sn-search-seg");
    const panels = {
        where: document.getElementById("panelWhere"),
        when: document.getElementById("panelWhen"),
        who: document.getElementById("panelWho"),
    };

    const whereInput = document.getElementById("searchWhereInput");
    const whenDisplay = document.getElementById("searchWhenDisplay");
    const whoDisplay = document.getElementById("searchWhoDisplay");

    const hiddenCheckIn = document.getElementById("searchCheckIn");
    const hiddenCheckOut = document.getElementById("searchCheckOut");
    const hiddenTol = document.getElementById("searchFlexTolerance");
    const hiddenFlexLen = document.getElementById("searchFlexLength");
    const hiddenFlexMonths = document.getElementById("searchFlexMonths");
    const hiddenGuests = document.getElementById("searchGuestsTotal");

    // 1. Open / Close Popovers
    function openPanel(name) {
        pill.classList.add("is-active");
        segments.forEach((s) =>
            s.classList.toggle("active", s.dataset.panel === name),
        );
        Object.keys(panels).forEach((k) => {
            panels[k].classList.toggle("d-none", k !== name);
        });
    }

    function closeAllPanels() {
        pill.classList.remove("is-active");
        segments.forEach((s) => s.classList.remove("active"));
        Object.values(panels).forEach((p) => p.classList.add("d-none"));
    }

    segments.forEach((seg) => {
        seg.addEventListener("click", (e) => {
            if (e.target.closest("#snSearchSubmitBtn")) return;
            openPanel(seg.dataset.panel);
            if (seg.dataset.panel === "where") whereInput.focus();
        });
    });

    document.addEventListener("click", (e) => {
        if (!wrapper.contains(e.target)) closeAllPanels();
    });

    // 2. Suggested Destinations Click
    wrapper.querySelectorAll(".sn-dest-item").forEach((btn) => {
        btn.addEventListener("click", () => {
            whereInput.value = btn.dataset.value;
            openPanel("when");
        });
    });

    // 3. WHEN Tabs (Dates / Flexible)
    const tabBtns = wrapper.querySelectorAll(".sn-when-tab");
    const tabDates = document.getElementById("whenTabDates");
    const tabFlexible = document.getElementById("whenTabFlexible");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const isDates = btn.dataset.tab === "dates";
            tabDates.classList.toggle("d-none", !isDates);
            tabFlexible.classList.toggle("d-none", isDates);
        });
    });

    // 4. Dual Calendar State
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
    let checkInDate = null;
    let checkOutDate = null;
    let tolerance = "exact";

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ];
    const shortMonths = monthNames.map((m) => m.slice(0, 3));
    const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

    function formatISO(d) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function updateWhenDisplay() {
        if (checkInDate && checkOutDate) {
            const tolLabel = tolerance === "exact" ? "" : ` ±${tolerance}`;
            whenDisplay.textContent = `${shortMonths[checkInDate.getMonth()]} ${checkInDate.getDate()} – ${shortMonths[checkOutDate.getMonth()]} ${checkOutDate.getDate()}${tolLabel}`;
            whenDisplay.classList.add("has-value");
            hiddenCheckIn.value = formatISO(checkInDate);
            hiddenCheckOut.value = formatISO(checkOutDate);
        } else if (checkInDate) {
            whenDisplay.textContent = `${shortMonths[checkInDate.getMonth()]} ${checkInDate.getDate()} – Add date`;
            whenDisplay.classList.add("has-value");
            hiddenCheckIn.value = formatISO(checkInDate);
            hiddenCheckOut.value = "";
        } else {
            whenDisplay.textContent = "Add dates";
            whenDisplay.classList.remove("has-value");
            hiddenCheckIn.value = "";
            hiddenCheckOut.value = "";
        }
    }

    function buildMonthHTML(dateObj) {
        const year = dateObj.getFullYear();
        const month = dateObj.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let html = `<div><div class="sn-cal-month-title">${monthNames[month]} ${year}</div>`;
        html += `<div class="sn-cal-weekdays">${weekdays.map((w) => `<span>${w}</span>`).join("")}</div>`;
        html += `<div class="sn-cal-days">`;

        for (let i = 0; i < firstDay; i++) {
            html += `<span class="sn-cal-day empty"></span>`;
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const cellDate = new Date(year, month, d);
            const isPast = cellDate < today;
            const classes = ["sn-cal-day"];
            if (isPast) classes.push("disabled");

            if (checkInDate && cellDate.getTime() === checkInDate.getTime()) classes.push("selected");
            if (checkOutDate && cellDate.getTime() === checkOutDate.getTime()) classes.push("selected");
            if (checkInDate && checkOutDate && cellDate > checkInDate && cellDate < checkOutDate) {
                classes.push("in-range");
            }

            html += `<span class="${classes.join(" ")}" data-date="${formatISO(cellDate)}">${d}</span>`;
        }

        html += `</div></div>`;
        return html;
    }

    function renderCalendars() {
        const grid = document.getElementById("calMonthsGrid");
        if (!grid) return;
        const nextMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
        grid.innerHTML = buildMonthHTML(viewDate) + buildMonthHTML(nextMonth);

        grid.querySelectorAll(".sn-cal-day:not(.disabled):not(.empty)").forEach((cell) => {
            cell.addEventListener("click", () => {
                const picked = new Date(cell.dataset.date + "T00:00:00");
                if (!checkInDate || (checkInDate && checkOutDate) || picked < checkInDate) {
                    checkInDate = picked;
                    checkOutDate = null;
                } else {
                    checkOutDate = picked;
                }
                updateWhenDisplay();
                renderCalendars();
            });
        });
    }

    document.getElementById("calPrevBtn")?.addEventListener("click", () => {
        const minMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        if (viewDate > minMonth) {
            viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
            renderCalendars();
        }
    });

    document.getElementById("calNextBtn")?.addEventListener("click", () => {
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
        renderCalendars();
    });

    // Tolerance Pills
    wrapper.querySelectorAll("#tolerancePills .sn-flex-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            wrapper.querySelectorAll("#tolerancePills .sn-flex-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            tolerance = btn.dataset.tol;
            hiddenTol.value = tolerance;
            updateWhenDisplay();
        });
    });

    // 5. Flexible Mode
    let selectedFlexLen = "Week";
    const selectedFlexMonths = new Set();

    wrapper.querySelectorAll("#flexLengthPills .sn-flex-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            wrapper.querySelectorAll("#flexLengthPills .sn-flex-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            selectedFlexLen = btn.dataset.len;
            hiddenFlexLen.value = selectedFlexLen;
            updateFlexDisplay();
        });
    });

    const flexMonthCards = document.getElementById("flexMonthCards");
    if (flexMonthCards) {
        for (let i = 1; i <= 6; i++) {
            const mDate = new Date(today.getFullYear(), today.getMonth() + i, 1);
            const label = `${monthNames[mDate.getMonth()]} ${mDate.getFullYear()}`;
            const card = document.createElement("button");
            card.type = "button";
            card.className = "sn-month-card";
            card.innerHTML = `<i class="fa-regular fa-calendar mb-2 d-block fs-5 text-secondary"></i><div class="fw-semibold small text-dark">${monthNames[mDate.getMonth()]}</div><div class="text-muted" style="font-size:0.75rem">${mDate.getFullYear()}</div>`;
            card.addEventListener("click", () => {
                card.classList.toggle("active");
                if (selectedFlexMonths.has(label)) selectedFlexMonths.delete(label);
                else selectedFlexMonths.add(label);
                hiddenFlexMonths.value = Array.from(selectedFlexMonths).join(",");
                updateFlexDisplay();
            });
            flexMonthCards.appendChild(card);
        }
    }

    function updateFlexDisplay() {
        if (selectedFlexMonths.size > 0) {
            const first = Array.from(selectedFlexMonths)[0].split(" ")[0].slice(0, 3);
            whenDisplay.textContent = `${selectedFlexLen} in ${first}${selectedFlexMonths.size > 1 ? ` +${selectedFlexMonths.size - 1}` : ""}`;
            whenDisplay.classList.add("has-value");
        }
    }

    renderCalendars();

    // 6. Guests Counter Logic
    const counts = { adults: 0, children: 0, infants: 0, pets: 0 };

    function updateGuestsUI() {
        Object.keys(counts).forEach((type) => {
            const valEl = document.getElementById(`cnt-${type}`);
            if (valEl) valEl.textContent = counts[type];
            const minusBtn = wrapper.querySelector(`.sn-cnt-btn[data-type="${type}"][data-dir="-1"]`);
            if (minusBtn) minusBtn.disabled = counts[type] <= 0;
        });

        const totalGuests = counts.adults + counts.children;
        hiddenGuests.value = totalGuests > 0 ? totalGuests : "";

        const parts = [];
        if (totalGuests > 0) parts.push(`${totalGuests} ${totalGuests === 1 ? "guest" : "guests"}`);
        if (counts.infants > 0) parts.push(`${counts.infants} ${counts.infants === 1 ? "infant" : "infants"}`);
        if (counts.pets > 0) parts.push(`${counts.pets} ${counts.pets === 1 ? "pet" : "pets"}`);

        if (parts.length > 0) {
            whoDisplay.textContent = parts.join(", ");
            whoDisplay.classList.add("has-value");
        } else {
            whoDisplay.textContent = "Add guests";
            whoDisplay.classList.remove("has-value");
        }
    }

    wrapper.querySelectorAll(".sn-cnt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const type = btn.dataset.type;
            const dir = Number(btn.dataset.dir);
            counts[type] = Math.max(0, counts[type] + dir);
            // Agar user children/infants/pets add kare toh min 1 adult auto-set
            if (type !== "adults" && counts[type] > 0 && counts.adults === 0) {
                counts.adults = 1;
            }
            updateGuestsUI();
        });
    });
});