// ===================== LABEL: WAIT FOR DOM READY =====================
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================== LABEL: VARIABLES =====================
    const searchInput = document.getElementById("searchInput");
    const apps = document.querySelectorAll(".app-item");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const suggestionsList = document.getElementById("suggestions");
    const topApps = document.querySelectorAll(".top-app");
    const viewer = document.getElementById("imageViewer");
    const viewerImg = document.getElementById("viewerImg");
    const closeViewer = document.querySelector(".close-viewer");
    const screenshots = document.querySelectorAll(".screenshots img");

    // Safety check - ensure all required elements exist
    if (!searchInput || !suggestionsList || apps.length === 0) {
        console.error("Required DOM elements not found");
        return;
    }

    // ✅ SHOW ALL APPS ON PAGE LOAD (FIXED - Moved inside main function)
    apps.forEach(app => {
        app.classList.remove('hidden');
    });

    // ===================== LABEL: SEARCH & HIGHLIGHT =====================
    searchInput.addEventListener("input", () => {
        let value = searchInput.value.toLowerCase().trim();
        
        // Show/hide suggestions list
        if (value) {
            suggestionsList.style.display = "block";
        } else {
            suggestionsList.style.display = "none";
            suggestionsList.innerHTML = "";
        }

        apps.forEach(app => {
            let title = app.querySelector("h2")?.innerText.toLowerCase() || "";
            let keywords = app.dataset.keywords?.toLowerCase() || "";
            let match = title.includes(value) || keywords.includes(value);

            if (match) {
                app.classList.remove("hidden");
                app.classList.add("highlight");
            } else {
                app.classList.add("hidden");
                app.classList.remove("highlight");
            }

            // Add to suggestions
            if (value && title.includes(value)) {
                let li = document.createElement("li");
                li.innerText = app.querySelector("h2")?.innerText || "";
                li.dataset.target = app.id;

                li.addEventListener("click", () => {
                    let targetApp = document.getElementById(li.dataset.target);
                    if (targetApp) {
                        targetApp.scrollIntoView({ behavior: "smooth", block: "center" });
                        targetApp.classList.add("highlight");
                        setTimeout(() => targetApp.classList.remove("highlight"), 2000);
                    }
                    suggestionsList.style.display = "none";
                    suggestionsList.innerHTML = "";
                    searchInput.value = "";
                    searchInput.blur();
                });

                // Remove existing suggestion to avoid duplicates
                const existing = suggestionsList.querySelector(`[data-target="${app.id}"]`);
                if (existing) {
                    existing.remove();
                }
                suggestionsList.appendChild(li);
            }
        });
    });

    // ===================== LABEL: CATEGORY FILTER =====================
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            let filter = btn.dataset.filter;

            apps.forEach(app => {
                if (filter === "all" || app.dataset.category === filter) {
                    app.classList.remove("hidden");
                } else {
                    app.classList.add("hidden");
                }
            });

            // Clear search when filtering
            searchInput.value = "";
            suggestionsList.style.display = "none";
            suggestionsList.innerHTML = "";
            apps.forEach(app => app.classList.remove("highlight"));
        });
    });

    // ===================== LABEL: CLICKABLE TOP APPS =====================
    topApps.forEach(top => {
        top.addEventListener("click", () => {
            let target = document.getElementById(top.dataset.target);
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "center" });
                target.classList.add("highlight");
                target.classList.remove("hidden");
                setTimeout(() => target.classList.remove("highlight"), 2000);
                
                // Clear filters and search
                filterBtns[0].click(); // Click "All" filter
                searchInput.value = "";
                suggestionsList.style.display = "none";
                suggestionsList.innerHTML = "";
            }
        });
    });

    // ===================== LABEL: IMAGE VIEWER =====================
    if (viewer && viewerImg && closeViewer && screenshots.length > 0) {
        screenshots.forEach(img => {
            img.addEventListener("click", () => {
                viewer.classList.add("active");
                viewerImg.src = img.src;
                document.body.style.overflow = "hidden"; // Prevent background scroll
            });
        });

        closeViewer.addEventListener("click", () => {
            viewer.classList.remove("active");
            document.body.style.overflow = ""; // Restore scroll
        });

        viewer.addEventListener("click", (e) => {
            if (e.target === viewer) {
                viewer.classList.remove("active");
                document.body.style.overflow = "";
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && viewer.classList.contains("active")) {
                viewer.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }

    // ===================== LABEL: CLEAR SUGGESTIONS ON OUTSIDE CLICK =====================
    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !suggestionsList.contains(e.target)) {
            suggestionsList.style.display = "none";
            suggestionsList.innerHTML = "";
        }
    });

    // Prevent suggestions from closing when clicking inside search container
    searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) {
            suggestionsList.style.display = "block";
        }
    });

});