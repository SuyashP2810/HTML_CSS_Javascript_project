let bookings = [];

function addBooking() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let room = document.getElementById("roomType").value;
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;

    if (!name || !phone || !checkin || !checkout) {
        alert("Please fill all details!");
        return;
    }

    let booking = { name, phone, room, checkin, checkout };
    bookings.push(booking);
    displayBookings();

    // Clear Form
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("roomType").value = "Single";
    document.getElementById("checkin").value = "";
    document.getElementById("checkout").value = "";
}

function displayBookings() {
    let table = document.getElementById("bookingTable");
    table.innerHTML = "";

    bookings.forEach((b, index) => {
        table.innerHTML += `
        <tr>
            <td>${b.name}</td>
            <td>${b.phone}</td>
            <td>${b.room}</td>
            <td>${b.checkin}</td>
            <td>${b.checkout}</td>
            <td><button class="delete-btn" onclick="deleteBooking(${index})">Delete</button></td>
        </tr>
        `;
    });
}

function deleteBooking(index) {
    bookings.splice(index, 1);
    displayBookings();
}
