import { type Inbox, MailinatorClient, type Message } from 'mailinator-client';
import { GetInboxRequest, GetMessageRequest } from 'mailinator-client';
import { type IRestResponse } from 'typed-rest-client';

export class EmailCodeExtractor {
    private readonly domainName: string = 'mailinator.com';
    private readonly apiKey: string = process.env.MAILINATOR_API_KEY || '';
    private readonly inboxName: string = process.env.MAILINATOR_INBOX_NAME || '';
    private readonly mailinatorClient: MailinatorClient = new MailinatorClient(this.apiKey);

    constructor(email: string = 'testuser@mailinator.com') {
        this.inboxName = email.split('@')[0] || this.inboxName;
    }

    async getMessageID(since: number = 0): Promise<string | null> {
        const response: IRestResponse<Inbox> = await this.mailinatorClient.request(new GetInboxRequest(this.inboxName, this.domainName));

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

    async getOTPFromMessageBody(messageId: string): Promise<string | null> {
        const marker = 'Your OTP code is: ';
        try {
            const response: IRestResponse<Message> = await this.mailinatorClient.request(new GetMessageRequest(this.domainName, messageId));

            const parts = response.result?.parts ?? [];
            for (const part of parts) {
                const stringifiedBody: string = JSON.stringify(part?.body) ?? '';
                const body: string = JSON.parse(stringifiedBody) ?? '';

                const after = body.split(marker)[1];
                if (after) {
                    const otp = after.split(' ')[0];
                    console.info(`Extracted OTP from email: ${otp}`);
                    return otp;
                }
            }
        } catch (error) {
            console.error(`Error while fetching message with ID: ${messageId}`, error);
        }

        console.warn(`No OTP found in email with ID: ${messageId}`);
        return null;
    }
}    