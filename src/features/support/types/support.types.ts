// ============================================================
// SUPPORT TYPES
// ============================================================

export type TicketCategory =
    | 'technical'
    | 'billing'
    | 'account'
    | 'feature'
    | 'bug'
    | 'hostel'
    | 'other';

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'new' | 'open' | 'in-progress' | 'resolved' | 'closed';

export interface SupportTicket {
    id?: string;
    subject: string;
    category: TicketCategory;
    priority: TicketPriority;
    description: string;
    attachments?: TicketAttachment[];

    // User info
    user_id?: string;
    user_name?: string;
    user_email?: string;
    user_phone?: string;

    // Metadata
    status: TicketStatus;
    created_at: any;
    updated_at: any;
    resolved_at?: any;
}

export interface TicketAttachment {
    name: string;
    size: number;
    type: string;
    data?: string; // base64
}

export interface ContactChannel {
    id: string;
    name: string;
    icon: string;
    color: string;
    primary: string;
    secondary?: string;
    action: string;
    link: string;
}

// ============================================================
// YOUR PERSONAL CONTACT INFORMATION
// ============================================================

export const SUPPORT_CONTACTS: ContactChannel[] = [
    {
        id: 'email',
        name: 'Email Support',
        icon: 'Mail',
        color: 'purple',
        primary: 'edgelinks@gmail.com',
        secondary: 'sobosamuel@edgelinks.biz',
        action: 'Send Email',
        link: 'mailto:edgelinks@gmail.com,sobosamuel@edgelinks.biz'
    },
    {
        id: 'phone',
        name: 'Phone Support',
        icon: 'Phone',
        color: 'green',
        primary: '+234 810 314 1322',
        action: 'Call Now',
        link: 'tel:+2348103141322'
    },
    {
        id: 'whatsapp',
        name: 'WhatsApp',
        icon: 'MessageSquare',
        color: 'emerald',
        primary: '+234 810 314 1322',
        action: 'Start Chat',
        link: 'https://wa.me/2348103141322'
    },
    {
        id: 'twitter',
        name: 'Twitter / X',
        icon: 'Twitter',
        color: 'blue',
        primary: '@edgelinks',
        action: 'DM us',
        link: 'https://twitter.com/edgelinks'
    },
    {
        id: 'tiktok',
        name: 'TikTok',
        icon: 'Video',
        color: 'pink',
        primary: '@edgelinks',
        action: 'Message',
        link: 'https://tiktok.com/@edgelinks'
    },
    {
        id: 'youtube',
        name: 'YouTube',
        icon: 'Youtube',
        color: 'red',
        primary: '@edgelinks',
        action: 'Subscribe',
        link: 'https://youtube.com/@edgelinks'
    }
];

export const TICKET_CATEGORIES: { value: TicketCategory; label: string }[] = [
    { value: 'technical', label: 'Technical Issue' },
    { value: 'billing', label: 'Billing & Payments' },
    { value: 'account', label: 'Account Management' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'hostel', label: 'Hostel Related' },
    { value: 'other', label: 'Other' }
];

export const TICKET_PRIORITIES: { value: TicketPriority; label: string }[] = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
];
