"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ui_fixture_1 = require("../../src/fixtures/ui-fixture");
const path = __importStar(require("path"));
const fs_1 = require("fs");
const filteredEvent_mock_json_1 = __importDefault(require("../../src/data/api-data/filteredEvent-mock.json"));
const mockDataPath = path.join(__dirname, '../../src/data/api-data/events-mock.json');
const mockData = (0, fs_1.readFileSync)(mockDataPath, 'utf-8');
const mockDataJson = JSON.parse(mockData);
(0, ui_fixture_1.test)('Verify /GET events api can be intercepted and send back mocked response', async ({ homePage, eventsPage, bookEventPage }) => {
    homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12', async (route) => {
        const response = await route.fetch();
        await route.fulfill({ response, json: mockDataJson });
    });
    homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events?category=Conference&city=Hyderabad&page=1&limit=12', async (route) => {
        const response = await route.fetch();
        await route.fulfill({ response, json: filteredEvent_mock_json_1.default });
    });
    homePage.page.route('https://api.eventhub.rahulshettyacademy.com/api/events/4', async (route) => {
        const formattedJson = {
            "success": true,
            "data": filteredEvent_mock_json_1.default.data,
        };
        await route.fulfill({
            status: 200,
            contentType: 'application/json', json: formattedJson
        });
    });
    await homePage.browseEventsButton.click();
    await (0, ui_fixture_1.expect)(eventsPage.searchInput).toBeVisible();
    await eventsPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12');
    await (0, ui_fixture_1.expect)(eventsPage.eventCards).toHaveCount(4);
    for (const title of await eventsPage.eventCardTitles.all()) {
        await (0, ui_fixture_1.expect)(title).not.toHaveText('World Tech Summit');
    }
    const eventCards = eventsPage.eventCards;
    for (const event of mockDataJson.data) {
        // Scope to the specific card containing this event's unique title
        const card = eventCards.filter({ hasText: event.title });
        // Validate price and available seats
        const formattedPrice = Number(event.price).toLocaleString("en-US");
        await (0, ui_fixture_1.expect)(card).toContainText(String(formattedPrice));
        await (0, ui_fixture_1.expect)(card).toContainText(String(event.availableSeats));
    }
    await eventsPage.page.pause();
    await eventsPage.eventCityDropdown.selectOption('Hyderabad');
    await eventsPage.eventTypeDropdown.selectOption('Conference');
    await eventsPage.bookNowButton.click();
    await bookEventPage.page.waitForResponse('https://api.eventhub.rahulshettyacademy.com/api/events/4');
    await (0, ui_fixture_1.expect)(bookEventPage.page).toHaveURL(/\/4$/);
    await (0, ui_fixture_1.expect)(bookEventPage.eventTitle.first()).toHaveText('Test Conference in Hyderabad');
    await (0, ui_fixture_1.expect)(bookEventPage.ticketCount).toHaveText('1');
    await bookEventPage.ticketIncrement.click();
    await (0, ui_fixture_1.expect)(bookEventPage.ticketCount).toHaveText('2');
    await (0, ui_fixture_1.expect)(bookEventPage.totalCost).toContainText(String(2 * 2000));
});
//# sourceMappingURL=homepage.spec.js.map