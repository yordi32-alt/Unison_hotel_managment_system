
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        // Change menu icon
        if (navLinks.classList.contains("show")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }

    });

    // Close menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.innerHTML = "☰";
        });

    });

}


// =====================================
// 2. SET MINIMUM CHECK-IN DATE
// =====================================

const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

if (checkIn && checkOut) {

    // Get today's date
    const today = new Date();

    // Format date as YYYY-MM-DD
    const todayString = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    // Prevent selecting dates in the past
    checkIn.min = todayString;
    checkOut.min = todayString;


    // Update checkout date when check-in changes
    checkIn.addEventListener("change", function () {

        checkOut.min = checkIn.value;

        if (checkOut.value && checkOut.value <= checkIn.value) {
            checkOut.value = "";
        }

    });

}


// =====================================
// 3. BOOKING SEARCH VALIDATION
// =====================================

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const checkInDate = checkIn.value;
        const checkOutDate = checkOut.value;

        const guests = document.getElementById("guests").value;

        if (!checkInDate || !checkOutDate) {

            alert("Please select your check-in and check-out dates.");

            return;

        }

        if (checkOutDate <= checkInDate) {

            alert("Check-out date must be after check-in date.");

            return;

        }

        // Save booking search information
        const bookingSearch = {

            checkIn: checkInDate,
            checkOut: checkOutDate,
            guests: guests

        };

        sessionStorage.setItem(
            "bookingSearch",
            JSON.stringify(bookingSearch)
        );

        // Open booking page
        window.location.href = "booking.html";

    });

}


// =====================================
// 4. SCROLL TO TOP BUTTON
// =====================================

// Create button
const scrollButton = document.createElement("button");

scrollButton.innerHTML = "↑";
scrollButton.className = "scroll-top";

scrollButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollButton);


// Show button when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        scrollButton.classList.add("visible");

    } else {

        scrollButton.classList.remove("visible");

    }

});


// Scroll to top when clicked
scrollButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// =====================================
// 5. FOOTER CURRENT YEAR
// =====================================

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.innerHTML =
        "© " + new Date().getFullYear() +
        " UniSon Hotel. All Rights Reserved.";

}
/* ==================================
   BOOKING PAGE JAVASCRIPT
================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const bookingRoom = document.getElementById("bookingRoom");
    const guestName = document.getElementById("guestName");
    const guestEmail = document.getElementById("guestEmail");
    const guestPhone = document.getElementById("guestPhone");
    const guestCount = document.getElementById("guestCount");

    const bookingCheckIn = document.getElementById("bookingCheckIn");
    const bookingCheckOut = document.getElementById("bookingCheckOut");

    const summaryRoom = document.getElementById("summaryRoom");
    const summaryNights = document.getElementById("summaryNights");
    const summaryPrice = document.getElementById("summaryPrice");
    const summaryTotal = document.getElementById("summaryTotal");

    const bookingMessage = document.getElementById("bookingMessage");

    // Room prices per night
    const bookingRoomPrices = {
        standard: 60,
        deluxe: 85,
        suite: 150,
        family: 120,
        executive: 130,
        presidential: 200
    };

    const bookingRoomNames = {
        standard: "Standard Room",
        deluxe: "Deluxe Room",
        suite: "Luxury Suite",
        family: "Family Room",
        executive: "Executive Room",
        presidential: "Presidential Suite"
    };

    // Set today's date as the earliest check-in date
    const today = new Date();
    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingCheckIn.min = todayString;
    bookingCheckOut.min = todayString;

    // Get selected room from URL
    const bookingParams = new URLSearchParams(window.location.search);
    const selectedRoom = bookingParams.get("room");

    if (selectedRoom && bookingRoomPrices[selectedRoom]) {
        bookingRoom.value = selectedRoom;
    }

    // Get booking dates from homepage search
    const savedSearch = sessionStorage.getItem("bookingSearch");

    if (savedSearch) {
        const searchData = JSON.parse(savedSearch);

        if (searchData.checkIn) {
            bookingCheckIn.value = searchData.checkIn;
        }

        if (searchData.checkOut) {
            bookingCheckOut.value = searchData.checkOut;
        }

        if (searchData.guests) {
            guestCount.value = searchData.guests;
        }
    }

    // Calculate booking price
    function updateBookingSummary() {

        const room = bookingRoom.value;
        const checkIn = bookingCheckIn.value;
        const checkOut = bookingCheckOut.value;

        const price = bookingRoomPrices[room] || 0;

        let nights = 0;

        if (checkIn && checkOut) {

            const startDate = new Date(checkIn + "T00:00:00");
            const endDate = new Date(checkOut + "T00:00:00");

            const difference = endDate - startDate;

            if (difference > 0) {
                nights = difference / (1000 * 60 * 60 * 24);
            }
        }

        summaryRoom.textContent = bookingRoomNames[room] || "Not selected";
        summaryNights.textContent = nights;
        summaryPrice.textContent = "$" + price;
        summaryTotal.textContent = "$" + (price * nights);
    }

    // Update checkout minimum date
    bookingCheckIn.addEventListener("change", function () {

        bookingCheckOut.min = bookingCheckIn.value;

        if (bookingCheckOut.value && bookingCheckOut.value <= bookingCheckIn.value) {
            bookingCheckOut.value = "";
        }

        updateBookingSummary();
    });

    // Listen for changes
    bookingRoom.addEventListener("change", updateBookingSummary);
    bookingCheckOut.addEventListener("change", updateBookingSummary);

    // Initial calculation
    updateBookingSummary();

    // Submit booking
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        bookingMessage.className = "booking-message";
        bookingMessage.textContent = "";

        const room = bookingRoom.value;
        const checkIn = bookingCheckIn.value;
        const checkOut = bookingCheckOut.value;
        const guests = Number(guestCount.value);

        const startDate = new Date(checkIn + "T00:00:00");
        const endDate = new Date(checkOut + "T00:00:00");

        const nights = (endDate - startDate) / (1000 * 60 * 60 * 24);

        // Validate room selection
        if (!room || !bookingRoomPrices[room]) {
            showBookingError("Please select a room.");
            return;
        }

        // Validate dates
        if (!checkIn || !checkOut || nights <= 0) {
            showBookingError("Please select valid check-in and check-out dates.");
            return;
        }

        // Validate guest count
        if (guests < 1 || guests > 4) {
            showBookingError("Please select a valid number of guests.");
            return;
        }

        const totalPrice = bookingRoomPrices[room] * nights;

        // Create reservation object
        const reservation = {
            bookingId: "LS" + Date.now(),
            guestName: guestName.value.trim(),
            email: guestEmail.value.trim(),
            phone: guestPhone.value.trim(),
            room: bookingRoomNames[room],
            roomType: room,
            guests: guests,
            checkIn: checkIn,
            checkOut: checkOut,
            nights: nights,
            totalPrice: totalPrice,
            bookingDate: new Date().toLocaleDateString()
        };

        // Save reservation in browser storage
        try {

            const existingBookings = JSON.parse(
                localStorage.getItem("lumaStayBookings") || "[]"
            );

            existingBookings.push(reservation);

            localStorage.setItem(
                "lumaStayBookings",
                JSON.stringify(existingBookings)
            );

        } catch (error) {

            showBookingError("Unable to save your reservation in this browser.");
            return;

        }

        // Show confirmation
        bookingMessage.className = "booking-message success";

        bookingMessage.innerHTML = `
            <strong>Reservation Submitted Successfully!</strong><br><br>
            Thank you, ${reservation.guestName}. Your demonstration reservation
            has been saved in this browser.<br><br>
            <strong>Booking ID:</strong> ${reservation.bookingId}<br>
            <strong>Room:</strong> ${reservation.room}<br>
            <strong>Check-in:</strong> ${reservation.checkIn}<br>
            <strong>Check-out:</strong> ${reservation.checkOut}<br>
            <strong>Total:</strong> $${reservation.totalPrice}<br><br>
            <em>This is a frontend demonstration. It is not a confirmed
            hotel reservation.</em>
        `;

        bookingMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        bookingForm.reset();

        bookingCheckIn.min = todayString;
        bookingCheckOut.min = todayString;

        updateBookingSummary();

    });

    // Display validation errors
    function showBookingError(message) {

        bookingMessage.className = "booking-message error";
        bookingMessage.textContent = message;

    }

}
/* ==============================
   CONTACT FORM
============================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const successMessage = document.getElementById("contactSuccess");

        if (!name || !email || !subject || !message) {

            alert("Please complete all the fields.");

            return;
        }

        successMessage.textContent =
            "Thank you, " + name +
            "! Your message has been received in this demo.";

        successMessage.style.display = "block";

        contactForm.reset();

    });

}
/* ==============================
   LOGIN PAGE
============================== */

// SHOW / HIDE PASSWORD

const toggleLoginPassword = document.getElementById("toggleLoginPassword");

if (toggleLoginPassword) {

    toggleLoginPassword.addEventListener("click", function() {

        const passwordInput = document.getElementById("loginPassword");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            toggleLoginPassword.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            toggleLoginPassword.textContent = "Show";

        }

    });

}


// LOGIN FORM

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const loginMessage = document.getElementById("loginMessage");

        if (!email || !password) {

            loginMessage.textContent = "Please enter your email and password.";
            loginMessage.style.display = "block";
            loginMessage.style.background = "#fdeaea";
            loginMessage.style.color = "#a52a2a";

            return;

        }

        loginMessage.textContent =
            "Login form submitted successfully in demonstration mode. " +
            "Account authentication will be connected when we add a backend.";

        loginMessage.style.display = "block";
        loginMessage.style.background = "#e8f5ec";
        loginMessage.style.color = "#24643b";

    });

}


// FORGOT PASSWORD

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function(event) {

        event.preventDefault();

        alert("Password recovery will be available when we connect the backend.");

    });

}
/* ==============================
   REGISTRATION PAGE
============================== */

// SHOW / HIDE PASSWORD

function setupPasswordToggle(buttonId, inputId) {

    const toggleButton = document.getElementById(buttonId);

    if (toggleButton) {

        toggleButton.addEventListener("click", function() {

            const passwordInput = document.getElementById(inputId);

            if (passwordInput.type === "password") {

                passwordInput.type = "text";
                toggleButton.textContent = "Hide";

            } else {

                passwordInput.type = "password";
                toggleButton.textContent = "Show";

            }

        });

    }

}

setupPasswordToggle("toggleRegisterPassword", "registerPassword");

setupPasswordToggle("toggleConfirmPassword", "confirmPassword");


// REGISTRATION FORM

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();

        const email = document.getElementById("registerEmail").value.trim();

        const phone = document.getElementById("registerPhone").value.trim();

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const acceptTerms = document.getElementById("acceptTerms").checked;

        const registerMessage = document.getElementById("registerMessage");


        // CHECK PASSWORD LENGTH

        if (password.length < 8) {

            showRegisterMessage("Password must contain at least 8 characters.", false);

            return;

        }


        // CHECK PASSWORD MATCH

        if (password !== confirmPassword) {

            showRegisterMessage("Passwords do not match. Please try again.", false);

            return;

        }


        // CHECK TERMS

        if (!acceptTerms) {

            showRegisterMessage("Please accept the terms and conditions.", false);

            return;

        }


        // DEMONSTRATION SUCCESS

        showRegisterMessage(
            "Welcome, " + name + "! Your registration form was completed successfully in demonstration mode.",
            true
        );


        // CLEAR FORM

        registerForm.reset();

    });


    function showRegisterMessage(message, success) {

        const registerMessage = document.getElementById("registerMessage");

        registerMessage.textContent = message;

        registerMessage.style.display = "block";

        if (success) {

            registerMessage.style.background = "#e8f5ec";

            registerMessage.style.color = "#24643b";

        } else {

            registerMessage.style.background = "#fdeaea";

            registerMessage.style.color = "#a52a2a";

        }

    }

}
// ===================================
// GUEST DASHBOARD
// ===================================

const dashboardTableBody = document.getElementById("bookingTableBody");

if (dashboardTableBody) {

    const savedBookings = JSON.parse(
        localStorage.getItem("lumaStayBookings") || "[]"
    );

    const dashboardEmptyMessage =
        document.getElementById("emptyBookings");

    const dashboardTable =
        document.getElementById("bookingTableWrapper");

    const dashboardTotal =
        document.getElementById("totalBookings");

    const dashboardUpcoming =
        document.getElementById("upcomingBookings");

    const dashboardGuests =
        document.getElementById("totalGuests");


    // Format dates
    function formatDashboardDate(dateValue) {

        if (!dateValue) return "N/A";

        const date = new Date(dateValue + "T00:00:00");

        if (isNaN(date.getTime())) return "N/A";

        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    }


    // Calculate booking status
    function getDashboardStatus(checkIn, checkOut) {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const start = new Date(checkIn + "T00:00:00");
        const end = new Date(checkOut + "T00:00:00");

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return "Upcoming";
        }

        if (today >= end) {
            return "Completed";
        }

        if (today >= start && today < end) {
            return "Ongoing";
        }

        return "Upcoming";
    }


    // Update dashboard
    function updateDashboard() {

        dashboardTableBody.innerHTML = "";

        dashboardTotal.textContent = savedBookings.length;

        let upcomingCount = 0;
        let guestCount = 0;

        if (savedBookings.length === 0) {

            dashboardEmptyMessage.style.display = "block";
            dashboardTable.style.display = "none";

        } else {

            dashboardEmptyMessage.style.display = "none";
            dashboardTable.style.display = "block";

        }


        savedBookings.forEach(function(booking) {

            const roomName = booking.roomName ||
                booking.roomType ||
                booking.room ||
                "Hotel Room";

            const checkIn = booking.checkIn || "";
            const checkOut = booking.checkOut || "";

            const guests = Number(
                booking.guests || booking.guestCount || 1
            );

            const totalPrice = Number(
                booking.totalPrice || booking.total || 0
            );

            const bookingId = booking.bookingId ||
                booking.id ||
                "LS-BOOKING";

            const status = getDashboardStatus(
                checkIn,
                checkOut
            );

            if (status === "Upcoming") {
                upcomingCount++;
            }

            guestCount += guests;


            // Create table row
            const row = document.createElement("tr");

            const cells = [
                { text: bookingId, className: "booking-id" },
                { text: roomName },
                { text: formatDashboardDate(checkIn) },
                { text: formatDashboardDate(checkOut) },
                { text: "$" + totalPrice.toFixed(2) },
                { text: status }
            ];

            cells.forEach(function(item, index) {

                const cell = document.createElement("td");

                cell.textContent = item.text;

                if (item.className) {
                    cell.className = item.className;
                }

                if (index === 5) {

                    const badge = document.createElement("span");

                    badge.className = "booking-status";

                    if (status === "Upcoming") {
                        badge.classList.add("status-upcoming");
                    } else if (status === "Ongoing") {
                        badge.classList.add("status-ongoing");
                    } else {
                        badge.classList.add("status-completed");
                    }

                    badge.textContent = status;

                    cell.textContent = "";
                    cell.appendChild(badge);

                }

                row.appendChild(cell);

            });

            dashboardTableBody.appendChild(row);

        });


        dashboardUpcoming.textContent = upcomingCount;
        dashboardGuests.textContent = guestCount;

    }


    updateDashboard();

}
