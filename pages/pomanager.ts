import { LoginPage } from './login.page';
import { HomePage } from './home.page';
import { EventsPage } from './events.page';
import { BookEventPage } from './bookevent.page';
import { SharedComponents } from './sharedComponents.page';
import { MyBookings } from './mybookings.page';
import { FinalBookingDetails } from './finalBookingDetails.page';
import { Page } from '@playwright/test';


export class POManager {
    private readonly loginPage: LoginPage;
    private readonly homePage: HomePage;
    private readonly eventsPage: EventsPage;
    private readonly bookEventPage: BookEventPage;
    private readonly sharedComponents: SharedComponents;
    private readonly myBookingsPage: MyBookings;
    private readonly finalBookingDetailsPage: FinalBookingDetails;

    constructor(readonly page: Page) {
        this.loginPage = new LoginPage(page);
        this.homePage = new HomePage(page);
        this.eventsPage = new EventsPage(page);
        this.bookEventPage = new BookEventPage(page);
        this.sharedComponents = new SharedComponents(page);
        this.myBookingsPage = new MyBookings(page);
        this.finalBookingDetailsPage = new FinalBookingDetails(page);

    }

    getLoginPage(): LoginPage {
        return this.loginPage;
    }

    getHomePage(): HomePage {
        return this.homePage;
    }

    getEventsPage(): EventsPage {
        return this.eventsPage;
    }

    getBookEventPage(): BookEventPage {
        return this.bookEventPage;
    }

    getSharedComponentPage(): SharedComponents {
        return this.sharedComponents;
    }
    getMyBookingsPage(): MyBookings {
        return this.myBookingsPage;
    }
    getFinalBookingDetailsPage(): FinalBookingDetails {
        return this.finalBookingDetailsPage;
    }

}


