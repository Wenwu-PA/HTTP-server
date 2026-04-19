export interface EmailData {
    name?: string;
    email: string;
    subject?: string;
    message?: string;
}
export interface ApiResponse {
    success: boolean;
    message?: string;
    error?: string;
    details?: string;
    timestamp?: string;
    data?: any;
}
export interface EmailConfig {
    user: string;
    pass: string;
    from?: string;
    to?: string;
}
//# sourceMappingURL=index.d.ts.map