const { describe } = require("node:test");

class Dashboard {
    constructor(page) {
        this.page = page
        this.cardtitlelocator = page.locator('article[data-testid] h3');
        this.cardDatelocator = page.locator('article[data-testid] span.line-clamp-1');
        this.bookButton = page.locator('#book-now-btn');
        this.eventDetail = page.locator('.items-start');
        this.headingDescription = page.locator(".text-lg.font-semibold.text-gray-900.mb-2");
        this.descriptionText = page.locator('p.text-gray-600.leading-relaxed.whitespace-pre-wrap');
        this.addButton = page.getByRole('button', { name: '+' })
        this.ticketCountLocator = page.locator('#ticket-count');
        this.decreaseButton = page.locator('div.flex.items-center.gap-3').locator('button').nth(0)
        this.Name = page.locator('#customerName');
        this.Email = page.locator('#customer-email');
        this.PhoneNumber = page.locator('#phone');
        this.confirmBookingButton = page.locator('#confirm-booking');
        this.eventPrice = page.locator('.text-2xl.font-bold.text-indigo-700');
        this.row = page.locator('div.flex.items-center.justify-between.text-sm');
    }
    async EventCardTitle() {
        return this.cardtitlelocator.allTextContents();

    }
    async EventCardDate() {
        return this.cardDatelocator.allTextContents();
    }
    async GetEventDetail() {
        const cards = await this.eventDetail.allTextContents();
        const filterCard = cards.filter(card => card.trim() !== 'This is a featured event — always available for practice');
        // const cleaned = filterCard.map(card=>card.slice(2));
        const details = {}
        filterCard.forEach(card => {
            if (card.includes('Date')) {
                details.Date = card.replace('📅Date', '').trim();
            }
            else if (card.includes('Time')) {
                details.Time = card.replace('🕐Time', '').trim();
            }
            else if (card.includes('Venue')) {
                details.Venue = card.replace('📍Venue', '').trim();
            }
            else if (card.includes('City')) {
                details.City = card.replace('🌆City', '').trim();
            }
            else if (card.includes('Available')) {
                details.Available = card.replace('🎫Available', '').trim();
            }
            else if (card.includes('Price per ticket')) {
                details["Price per ticket"] = card.replace('💰Price per ticket', '').trim();
            }

        });
        return details;

    }

    async EventDescriptionText() {
        return {
            heading: await this.headingDescription.textContent(),

            description: await this.descriptionText.textContent()
        };



    }
    async AddCountTicket(quantity) {

        for (let i = 0; i < quantity; i++) {
            await this.addButton.click();
            await this.page.waitForTimeout(200);
        }
        return { ticketCount: Number(await this.ticketCountLocator.textContent()) };

    }

    async DecreaseCountTickets(quantity) {
        for (let i = 0; i < quantity; i++) {
            await this.decreaseButton.click();
            await this.page.waitForTimeout(200);
        }
        return { decreaseCount: Number(await this.ticketCountLocator.textContent()) };
    }
    async EventBookingDetail(name, email, phoneNumber) {
        await this.Name.fill(name);
        await this.Email.fill(email);
        await this.PhoneNumber.fill(phoneNumber);
    }
    async OpenEvent(index) {
        await this.bookButton.nth(index).click();
    }
    async ConfirmBooking() {
        await this.confirmBookingButton.click();
    }
    async TicketPrice() {
        const Pricetext = await this.eventPrice.textContent();
        const Price = Number(Pricetext.replace(/[$,]/g, ''));

        for (let i = 0; i < 5; i++) {
            await this.addButton.click()
        }
        const NumberOfEvent = Number(await this.ticketCountLocator.textContent());

        const TotalPrice = (Price * NumberOfEvent);

        return { Price, NumberOfEvent, TotalPrice }

    };
    async GetBookingSummary() {
        const rows = this.row;
        const summary = {};
        const count = await rows.count();
        for (let i = 0; i < count; i++) {

            const texts = await rows.nth(i).locator('span').allTextContents();
            summary[texts[0].trim()] = texts[1].trim();
        }
        return summary;



    }
    async BookingDetail() {
        const summary = {};
        for (let i = 0; i < await this.row.count(); i++) {
            const texts = await this.row.nth(i).locator('span').allTextContents();
            summary[texts[0].trim()] = texts[texts.length - 1].trim();
        }
        return summary;

    }
    

}
module.exports = { Dashboard }