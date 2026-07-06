import { Page } from "@playwright/test";

export class BookingPage {

    constructor(private page: Page) {}

    async acceptTerms() {

        console.log("Accepting terms and conditions");

        await this.page
            .locator(
                '.pt-6 > .checkbox-item > .checkbox-container > .checkbox-custom > .material-symbols-outlined'
            )
            .click();

    }

    async confirmBooking() {

        console.log("Confirming booking");

        await this.page
            .getByRole('button', {
                name: 'lock Confirm Booking'
            })
            .click();

    }
}