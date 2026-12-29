import { LoginPage } from '../../src/pom/login.page';
import { HomePage } from '../../src/pom/home.page';
import { EventsPage } from '../../src/pom/events.page';
import { BookEventPage } from '../pom/bookevent.page';
import { SharedComponents } from '../pom/sharedComponents.page';
import { MyBookings } from '../pom/mybookings.page';
import { FinalBookingDetails } from '../pom/finalBookingDetails.page';
type myPagesType = {
    loginPage: LoginPage;
    homePage: HomePage;
    eventsPage: EventsPage;
    bookEventPage: BookEventPage;
    sharedComponentPage: SharedComponents;
    myBookingsPage: MyBookings;
    finalBookingPage: FinalBookingDetails;
};
export declare const test: import("@playwright/test").TestType<import("@playwright/test").PlaywrightTestArgs & import("@playwright/test").PlaywrightTestOptions & myPagesType, import("@playwright/test").PlaywrightWorkerArgs & import("@playwright/test").PlaywrightWorkerOptions>;
export { expect } from '@playwright/test';
//# sourceMappingURL=ui-fixture.d.ts.map