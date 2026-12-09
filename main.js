// js/main.js

document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------------------
    // 1. Mobile Navigation Drawer
    // ----------------------------------------------------
    const headerInner = document.querySelector(".header-inner");
    const mainNav = document.querySelector(".main-nav");

    if (headerInner && mainNav) {
        // Inject the menu toggle button dynamically
        const menuBtn = document.createElement("button");
        menuBtn.className = "menu-toggle";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-controls", "primary-navigation");
        menuBtn.setAttribute("aria-label", "Toggle navigation menu");
        menuBtn.innerHTML = "&#9776; Menu"; // Hamburger icon
        
        // Add ID to nav for ARIA controls
        mainNav.id = "primary-navigation";

        // Insert button before the nav
        headerInner.insertBefore(menuBtn, mainNav);

        // Toggle logic
        menuBtn.addEventListener("click", () => {
            const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
            menuBtn.setAttribute("aria-expanded", !isExpanded);
            mainNav.classList.toggle("is-open");
        });
    }

    // ----------------------------------------------------
    // 2. Interactive Filters (Live Search & Category)
    // ----------------------------------------------------
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const bookCards = document.querySelectorAll(".book-card-wrapper");
    const bookCountSpan = document.querySelector(".book-count");

    // Only run if we are on the books catalog page
    if (searchInput && categorySelect && bookCards.length > 0) {
        
        // Prevent default form submission to keep it client-side
        const searchForm = document.querySelector(".search-form");
        if (searchForm) {
            searchForm.addEventListener("submit", (e) => e.preventDefault());
        }

        const filterBooks = () => {
            const searchTerm = searchInput.value.toLowerCase().trim();
            const selectedCategory = categorySelect.value.toLowerCase();
            let visibleCount = 0;

            bookCards.forEach(wrapper => {
                const card = wrapper.querySelector(".book-card");
                const title = card.querySelector("h3").textContent.toLowerCase();
                const author = card.querySelector(".author-name").textContent.toLowerCase();
                const category = card.querySelector(".category-tag").textContent.toLowerCase();

                const matchesSearch = title.includes(searchTerm) || author.includes(searchTerm);
                // Check if "All Genres" is selected (which usually has value "All Genres")
                const matchesCategory = selectedCategory === "all genres" || category === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    wrapper.style.display = "flex"; // Show
                    visibleCount++;
                } else {
                    wrapper.style.display = "none"; // Hide
                }
            });

            // Update the count text dynamically
            if (bookCountSpan) {
                bookCountSpan.textContent = `Showing ${visibleCount} curated title${visibleCount !== 1 ? 's' : ''}`;
            }
        };

        // Attach event listeners for live search/filtering
        searchInput.addEventListener("input", filterBooks);
        categorySelect.addEventListener("change", filterBooks);
    }
});