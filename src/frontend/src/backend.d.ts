import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export type Result = {
    __kind__: "error";
    error: string;
} | {
    __kind__: "success";
    success: string;
};
export interface WaitlistEntry {
    name: string;
    email: string;
    timestamp: bigint;
}
export interface PreOrder {
    name: string;
    email: string;
    notebookInterest: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    getContactMessages(): Promise<Array<ContactMessage>>;
    getPreOrders(): Promise<Array<PreOrder>>;
    getWaitlist(): Promise<Array<WaitlistEntry>>;
    joinWaitlist(name: string, email: string): Promise<Result>;
    submitContact(name: string, email: string, message: string): Promise<Result>;
    submitPreOrder(name: string, email: string, notebookInterest: string, message: string): Promise<Result>;
}
