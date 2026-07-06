import { Given, When, Then } from "@cucumber/cucumber";

import { FlightSearchPage } from "../../pages/FlightSearchPage";
import { TravellerPage } from "../../pages/TravellerPage";
import { BookingPage } from "../../pages/BookingPage";

let flightPage: FlightSearchPage;
let travellerPage: TravellerPage;
let bookingPage: BookingPage;

Given(
    "User opens flight booking application",
    async function () {

        flightPage = new FlightSearchPage(this.page);

        await flightPage.openApplication();
    }
);

When(
    "User accepts cookies",
    async function () {

        await flightPage.acceptCookies();
    }
);

When(
    "User selects departure city {string}",
    async function (city) {

        await flightPage.selectDepartureCity(city);
    }
);

When(
    "User selects arrival city {string}",
    async function (city) {

        await flightPage.selectArrivalCity(city);
    }
);

When(
    "User selects departure date",
    async function () {

        await flightPage.selectDepartureDate();
    }
);

When(
    "User adds one adult traveller",
    async function () {

        await flightPage.addAdultTraveller();
    }
);

When(
    "User searches available flights",
    async function () {

        await flightPage.searchFlights();
    }
);

When(
    "User books first available flight",
    async function () {

        await flightPage.bookFirstFlight();

        travellerPage =
            new TravellerPage(this.page);

        bookingPage =
            new BookingPage(this.page);
    }
);

When(
    "User enters primary passenger details",
    async function () {

        await travellerPage.fillPrimaryPassenger();
    }
);

When(
    "User enters secondary passenger details",
    async function () {

        await travellerPage.fillSecondaryPassenger();
    }
);

When(
    "User accepts booking terms",
    async function () {

        await bookingPage.acceptTerms();
    }
);

Then(
    "User confirms booking",
    async function () {

        await bookingPage.confirmBooking();
    }
);