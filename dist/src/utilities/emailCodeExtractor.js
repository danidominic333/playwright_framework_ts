"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailCodeExtractor = void 0;
const mailinator_client_1 = require("mailinator-client");
const mailinator_client_2 = require("mailinator-client");
const typed_rest_client_1 = require("typed-rest-client");
class EmailCodeExtractor {
    domainName = 'mailinator.com';
    apiKey = process.env.MAILINATOR_API_KEY || '';
    inboxName = process.env.MAILINATOR_INBOX_NAME || '';
    mailinatorClient = new mailinator_client_1.MailinatorClient(this.apiKey);
    constructor(email = 'testuser@mailinator.com') {
        this.inboxName = email.split('@')[0] || this.inboxName;
    }
    async getMessageID(since = 0) {
        const response = await this.mailinatorClient.request(new mailinator_client_2.GetInboxRequest(this.inboxName, this.domainName));
        const msgs = response.result?.msgs ?? [];
        //when since is provided, skip emails that arrived before the OTP was triggered.
        //Allow 10 s of clock-skew between the test and the mailinator server.
        const candidates = since > 0 ? msgs.filter(msg => (msg.time ?? 0) >= since - 10_000) : msgs;
        const id = candidates[0]?.id ?? null;
        if (id === null) {
            console.warn(`No email found in inbox ${this.inboxName} since ${new Date(since).toISOString()}`);
        }
        return id;
    }
    async getOTPFromMessageBody(messageId) {
        const marker = 'Your OTP code is: ';
        try {
            const response = await this.mailinatorClient.request(new mailinator_client_2.GetMessageRequest(this.domainName, messageId));
            const parts = response.result?.parts ?? [];
            for (const part of parts) {
                const stringifiedBody = JSON.stringify(part?.body) ?? '';
                const body = JSON.parse(stringifiedBody) ?? '';
                const after = body.split(marker)[1];
                if (after) {
                    const otp = after.split(' ')[0];
                    console.info(`Extracted OTP from email: ${otp}`);
                    return otp;
                }
            }
        }
        catch (error) {
            console.error(`Error while fetching message with ID: ${messageId}`, error);
        }
        console.warn(`No OTP found in email with ID: ${messageId}`);
        return null;
    }
}
exports.EmailCodeExtractor = EmailCodeExtractor;
//# sourceMappingURL=emailCodeExtractor.js.map