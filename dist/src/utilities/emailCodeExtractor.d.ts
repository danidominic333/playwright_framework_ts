export declare class EmailCodeExtractor {
    private readonly domainName;
    private readonly apiKey;
    private readonly inboxName;
    private readonly mailinatorClient;
    constructor(email?: string);
    getMessageID(since?: number): Promise<string | null>;
    getOTPFromMessageBody(messageId: string): Promise<string | null>;
}
//# sourceMappingURL=emailCodeExtractor.d.ts.map