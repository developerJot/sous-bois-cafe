$(function () {

    // Add shadow to the sticky header when the page is scrolled
    $(window).on("scroll", function () {
        $("#siteHeader").toggleClass("scrolled", $(this).scrollTop() > 10);
    });

    // Close the mobile menu after clicking a normal link (not the Services toggle)
    $(".navbar-nav .nav-link:not(.dropdown-toggle), .dropdown-item").on("click", function () {
        if ($(window).width() < 992) {
            var menu = document.getElementById("mainNav");
            bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
        }
    });

    // Laptop: open Services dropdown on hover
    $(".navbar .dropdown").on("mouseenter", function () {
        if ($(window).width() >= 992) {
            bootstrap.Dropdown.getOrCreateInstance(this.querySelector(".dropdown-toggle")).show();
        }
    }).on("mouseleave", function () {
        if ($(window).width() >= 992) {
            bootstrap.Dropdown.getOrCreateInstance(this.querySelector(".dropdown-toggle")).hide();
        }
    });

    // Laptop: stop click from closing the hover-opened dropdown
    $(".dropdown-toggle").on("click", function (e) {
        if ($(window).width() >= 992) {
            e.preventDefault();
            e.stopPropagation();
        }
    });

});



(function () {
    var carousel = document.getElementById('testiCarousel');
    if (!carousel) return;
    var dots = carousel.querySelectorAll('.testi-dots button');

    carousel.addEventListener('slide.bs.carousel', function (e) {
        dots.forEach(function (d, i) {
            d.classList.toggle('active', i === e.to);
        });
    });
})();








//  < !-- ================= MENU HIGHLIGHTS: TABS SCRIPT ================= -->
(function () {
    var tabs = document.querySelectorAll('.menu-tab');
    var items = document.querySelectorAll('.menu-item');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var filter = tab.getAttribute('data-filter');

            tabs.forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');

            items.forEach(function (item) {
                var show = filter === 'all' || item.getAttribute('data-category') === filter;
                item.classList.remove('is-showing');
                if (show) {
                    item.classList.remove('is-hidden');
                    void item.offsetWidth; // restart the fade animation
                    item.classList.add('is-showing');
                } else {
                    item.classList.add('is-hidden');
                }
            });
        });
    });
})();