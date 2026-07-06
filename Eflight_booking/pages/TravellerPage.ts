import { Page } from "@playwright/test";

export class TravellerPage {

    constructor(private page: Page) { }

    async fillPrimaryPassenger() {

        console.log("Filling primary passenger");

        await this.page.waitForTimeout(3000);

        await this.page
            .getByRole('textbox', {
                name: 'Enter First Name'
            })
            .waitFor({
                state: 'visible'
            });

        await this.page
            .getByRole('combobox')
            .nth(0)
            .selectOption('Mr');

        await this.page
            .getByRole('textbox', {
                name: 'Enter First Name'
            })
            .fill('abc');

        await this.page
            .getByRole('textbox', {
                name: 'Enter Last Name'
            })
            .fill('tmt');

        await this.page
            .getByRole('textbox', {
                name: 'Enter Email'
            })
            .fill('tripathy2626@gmail.com');

        await this.page
            .getByRole('combobox')
            .nth(1)
            .selectOption('91');

        await this.page
            .getByRole('textbox', {
                name: 'Enter Phone Number'
            })
            .fill('2345678912');

        console.log("Primary passenger completed");
    }

    async fillSecondaryPassenger() {

        console.log("Filling secondary passenger");

        await this.page
            .locator(
                '.space-y-4 > .grid.grid-cols-1.md\\:grid-cols-3 > div > .select'
            )
            .selectOption('Mr');

        await this.page
            .getByRole('textbox', {
                name: 'First Name',
                exact: true
            })
            .fill('thm');

        await this.page
            .getByRole('textbox', {
                name: 'Last Name',
                exact: true
            })
            .fill('nnn');

        await this.page
            .locator(
                '.space-y-4 > div:nth-child(2) > div > .select'
            )
            .selectOption('IN');

        await this.page
            .locator(
                'div:nth-child(2) > div:nth-child(2) > .flex > .select.w-\\[30\\%\\]'
            )
            .selectOption('12');

        await this.page
            .locator(
                'div:nth-child(2) > div:nth-child(2) > .flex > select:nth-child(2)'
            )
            .selectOption('05');

        await this.page
            .locator(
                'div:nth-child(2) > div:nth-child(2) > .flex > select:nth-child(3)'
            )
            .selectOption('2000');

        await this.page
            .getByRole('textbox', {
                name: '- 15 Numbers'
            })
            .nth(1)
            .fill('567890');

        console.log("Secondary passenger completed");
    }
}