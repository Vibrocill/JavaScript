let flights = [];

function addFlight(flightNumber, destination, departureTime, capacity) {
    let flight = {
        flightNumber: flightNumber,
        destination: destination,
        departureTime: departureTime,
        capacity: capacity,
        passengers: []
    };

    flights.push(flight);
    console.log(`Flight ${flightNumber} added.`);
}

function cancelFlight(flightNumber) {
    for (let i = 0; i < flights.length; i++) {
        if (flights[i].flightNumber == flightNumber) {
            flights.splice(i, 1);
            console.log(`Flight ${flightNumber} cancelled.`);
            return;
        }
    }

    console.log("Flight not found.");
}

function registerPassenger(flightNumber, passengerName) {
    for (let i = 0; i < flights.length; i++) {
        if (flights[i].flightNumber === flightNumber) {
            if (flights[i].passengers.length < flights[i].capacity) {
                flights[i].passengers.push(passengerName);
                console.log(`Tourist ${passengerName} not registred on ${flightNumber}.`);
            } else {
                console.log("No seats on flight.");
            }

            return;
        }
    }

    console.log("Flight not found.");
}

function findFlightByNumber(flightNumber) {
    for (let i = 0; i < flights.length; i++) {
        if (flights[i].flightNumber === flightNumber) {
            console.log(flights[i]);
            return;
        }
    }

    console.log("Flight not found.");
}

function showAllFlights() {
    console.log("Flight list:");

    for (let i = 0; i < flights.length; i++) {
        console.log(flights[i]);
    }
}

function showFlightPassengers(flightNumber) {
    for (let i = 0; i < flights.length; i++) {
        if (flights[i].flightNumber === flightNumber) {
            console.log(`Пассажиры рейса ${flightNumber}:`);
            console.log(flights[i].passengers);
            return;
        }
    }

    console.log("Flight not found.");
}

addFlight("123", "London", "12:30", 150);
addFlight("234", "Berlin", "15:45", 100);
addFlight("456", "Paris", "18:00", 200);

registerPassenger("123", "Alex");
registerPassenger("23422", "John");
registerPassenger("234", "Anna");

findFlightByNumber("123");

showFlightPassengers("123");

showAllFlights();

cancelFlight("456");

showAllFlights();