import { Page } from "@playwright/test";

export class FlightSearchPage {

    constructor(private page: Page) { }

    async openApplication() {

        await this.page.goto(
            "https://phptravels.net/flights"
        );

        await this.page.waitForLoadState("networkidle");
    }

    async acceptCookies() {

        console.log("Accepting cookies...");

        await this.page
            .getByRole("button", {
                name: /I Understand/i
            })
            .click();
    }

    async selectDepartureCity(city: string) {

        console.log(`Selecting departure city: ${city}`);

        await this.page
            .locator(
                '.material-symbols-outlined.text-\\[\\#667085\\]'
            )
            .first()
            .click();

        const departureTextbox = this.page.getByRole(
            "textbox",
            {
                name: "Departure City or Airport"
            }
        );

        await departureTextbox.click();

        await departureTextbox.fill(city);

        await this.page.waitForTimeout(2000);

        await this.page
            .getByText("Bengaluru International")
            .click();

        console.log("Departure city selected");
    }

    async selectArrivalCity(city: string) {

        console.log(`Selecting arrival city: ${city}`);

        await this.page
            .locator("#fl_to_trigger")
            .click();

        const arrivalTextbox = this.page.getByRole(
            "textbox",
            {
                name: "Arrival City or Airport"
            }
        );

        await arrivalTextbox.click();

        await arrivalTextbox.fill(city);

        await this.page.waitForTimeout(2000);

        await this.page
            .getByText("Hyderabad, Telangana, India")
            .click();

        console.log("Arrival city selected");
    }

    async selectDepartureDate() {

        console.log("Selecting departure date");

        await this.page
            .getByRole("textbox", {
                name: "Departure Date"
            })
            .click();

        await this.page.waitForTimeout(1000);

        await this.page
            .getByText("8")
            .nth(3)
            .click();

        console.log("Departure date selected");
    }

    async addAdultTraveller() {

        console.log("Opening traveller popup");

        await this.page
            .locator(
                '.relative > div > .relative > .material-symbols-outlined.text-\\[\\#667085\\]'
            )
            .first()
            .click();

        await this.page.waitForTimeout(2000);

        console.log("Traveller popup opened");

        await this.page
            .getByRole("button", {
                name: "add"
            })
            .nth(1)
            .click();

        await this.page.waitForTimeout(1000);

        console.log("Adult traveller added");
    }

    async searchFlights() {

        console.log("Searching flights");

        await this.page
            .getByRole("button", {
                name: "Search Flights"
            })
            .click();

        await this.page.waitForLoadState("networkidle");

        console.log("Flight search completed");
    }

    async bookFirstFlight() {

        console.log("Booking first flight");

        await this.page
            .getByRole("button", {
                name: /Book Now/i
            })
            .first()
            .click();

        console.log("Waiting for booking page");

        await this.page
            .getByRole("textbox", {
                name: "Enter First Name"
            })
            .waitFor({
                state: "visible",
                timeout: 30000
            });

        console.log("Booking page loaded");
    }
}