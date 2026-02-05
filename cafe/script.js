document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Reservation request submitted! We\'ll confirm via email.');

});
document.getElementById('reservationForm')
.addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('resName').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const dish = document.getElementById('resDish').value;

    alert(
        "Reservation Details:\n\n" +
        "Name: " + name + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Dish: " + dish
    );

});
