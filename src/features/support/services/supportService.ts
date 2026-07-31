import { SupportTicket, TicketAttachment } from '../types/support.types';
import { SUPPORT_CONTACTS } from '../types/support.types';
import jsPDF from 'jspdf';

export const supportService = {
    // ============================================================
    // YOUR CONTACT INFORMATION
    // ============================================================
    CONTACTS: {
        EMAILS: ['edgelinks@gmail.com', 'sobosamuel@edgelinks.biz'],
        PHONE: '+2348103141322',
        WHATSAPP: '2348103141322',
        TWITTER: '@edgelinks',
        TIKTOK: '@edgelinks',
        YOUTUBE: '@edgelinks'
    },

    // ============================================================
    // TICKET SUBMISSION - ROUTED TO EMAIL, NOT DATABASE
    // ============================================================

    /**
     * Submit support ticket - SENDS TO EMAIL, no database storage
     */
    async submitTicket(ticket: Partial<SupportTicket>): Promise<{ success: boolean; message: string }> {
        try {
            // Generate PDF attachment
            const pdfBase64 = await this.generateTicketPDF(ticket);

            // Generate email content
            const { subject, body } = this.generateEmailContent(ticket);

            // Create mailto link with PDF attached (via data URI)
            const mailtoLink = this.createMailtoWithAttachment(
                this.CONTACTS.EMAILS.join(','),
                subject,
                body,
                pdfBase64,
                `support-ticket-${Date.now()}.pdf`
            );

            // Open email client
            window.location.href = mailtoLink;

            // Also trigger PDF download as backup
            setTimeout(() => {
                this.downloadTicketPDF(ticket);
            }, 500);

            return {
                success: true,
                message: 'Ticket submitted successfully. Please check your email client to send.'
            };
        } catch (error) {
            console.error('Error submitting ticket:', error);
            throw new Error('Failed to submit ticket. Please try again or contact us directly.');
        }
    },

    /**
     * Contact form submission - ROUTED TO EMAIL
     */
    async submitContactForm(data: any): Promise<{ success: boolean; message: string }> {
        try {
            const subject = encodeURIComponent(`Contact Form: ${data.subject || 'New Message'}`);
            const body = encodeURIComponent(
                `Name: ${data.name}\n` +
                `Email: ${data.email}\n` +
                `Phone: ${data.phone || 'Not provided'}\n\n` +
                `Message:\n${data.message}\n\n` +
                `---\n` +
                `Submitted via edgelinks Contact Form`
            );

            const mailtoLink = `mailto:${this.CONTACTS.EMAILS.join(',')}?subject=${subject}&body=${body}`;
            window.location.href = mailtoLink;

            return {
                success: true,
                message: 'Message prepared. Please send the email to complete submission.'
            };
        } catch (error) {
            console.error('Error submitting contact form:', error);
            throw error;
        }
    },

    /**
     * Investor inquiry - ROUTED TO EMAIL
     */
    async submitInvestorInquiry(data: any): Promise<{ success: boolean; message: string }> {
        try {
            const subject = encodeURIComponent(`Investor Inquiry: ${data.firmName}`);
            const body = encodeURIComponent(
                `Firm: ${data.firmName}\n` +
                `Contact: ${data.fullName}\n` +
                `Email: ${data.email}\n` +
                `Phone: ${data.phone}\n` +
                `Budget: ${data.budgetRange}\n` +
                `Model: ${data.investmentModel}\n` +
                `Timeline: ${data.timeline}\n\n` +
                `Message:\n${data.message || 'No additional message'}\n\n` +
                `---\n` +
                `Submitted via edgelinks Investor Portal`
            );

            const mailtoLink = `mailto:${this.CONTACTS.EMAILS.join(',')}?subject=${subject}&body=${body}`;
            window.location.href = mailtoLink;

            return {
                success: true,
                message: 'Inquiry prepared. Please send the email to complete submission.'
            };
        } catch (error) {
            console.error('Error submitting investor inquiry:', error);
            throw error;
        }
    },

    // ============================================================
    // PDF GENERATION
    // ============================================================

    /**
     * Generate PDF from ticket data
     */
    async generateTicketPDF(ticket: Partial<SupportTicket>): Promise<string> {
        return new Promise((resolve) => {
            const doc = new jsPDF();

            // Header
            doc.setFontSize(20);
            doc.setTextColor(212, 175, 55); // Gold color
            doc.text('EdgeLinks Support Ticket', 20, 20);

            // Ticket Info
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text(`Subject: ${ticket.subject || 'N/A'}`, 20, 40);
            doc.text(`Category: ${ticket.category || 'N/A'}`, 20, 50);
            doc.text(`Priority: ${ticket.priority?.toUpperCase() || 'N/A'}`, 20, 60);
            doc.text(`Date: ${new Date().toLocaleString()}`, 20, 70);

            // User Info (if available)
            let yPos = 80;
            if (ticket.user_name) {
                doc.text(`Name: ${ticket.user_name}`, 20, yPos);
                yPos += 10;
            }
            if (ticket.user_email) {
                doc.text(`Email: ${ticket.user_email}`, 20, yPos);
                yPos += 10;
            }
            if (ticket.user_phone) {
                doc.text(`Phone: ${ticket.user_phone}`, 20, yPos);
                yPos += 10;
            }

            // Description
            yPos += 10;
            doc.text('Description:', 20, yPos);
            yPos += 10;

            const splitDescription = doc.splitTextToSize(ticket.description || 'No description provided', 170);
            doc.text(splitDescription, 20, yPos);

            // Footer
            const pageCount = doc.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(10);
                doc.setTextColor(150, 150, 150);
                doc.text(
                    `Generated: ${new Date().toLocaleString()} | Contact: ${this.CONTACTS.EMAILS[0]}`,
                    20,
                    doc.internal.pageSize.height - 10
                );
            }

            // Convert to base64
            const pdfBase64 = doc.output('datauristring');
            resolve(pdfBase64);
        });
    },

    /**
     * Download ticket as PDF
     */
    downloadTicketPDF(ticket: Partial<SupportTicket>): void {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(212, 175, 55);
        doc.text('EdgeLinks Support Ticket', 20, 20);

        // Ticket Info
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Subject: ${ticket.subject || 'N/A'}`, 20, 40);
        doc.text(`Category: ${ticket.category || 'N/A'}`, 20, 50);
        doc.text(`Priority: ${ticket.priority?.toUpperCase() || 'N/A'}`, 20, 60);
        doc.text(`Date: ${new Date().toLocaleString()}`, 20, 70);

        // Description
        doc.text('Description:', 20, 90);
        const splitDescription = doc.splitTextToSize(ticket.description || 'No description provided', 170);
        doc.text(splitDescription, 20, 100);

        // Save
        doc.save(`edgelinks-support-ticket-${Date.now()}.pdf`);
    },

    /**
     * Download ticket as text file
     */
    downloadTicketAsText(ticket: Partial<SupportTicket>): void {
        const content = `EDGELINKS SUPPORT TICKET
=======================

Subject: ${ticket.subject || 'N/A'}
Category: ${ticket.category || 'N/A'}
Priority: ${ticket.priority?.toUpperCase() || 'N/A'}
Date: ${new Date().toLocaleString()}

${ticket.user_name ? `Name: ${ticket.user_name}\n` : ''}${ticket.user_email ? `Email: ${ticket.user_email}\n` : ''}${ticket.user_phone ? `Phone: ${ticket.user_phone}\n` : ''}
Description:
${ticket.description || 'No description provided'}

---
Contact Support:
Email: ${this.CONTACTS.EMAILS.join(', ')}
Phone: ${this.CONTACTS.PHONE}
WhatsApp: ${this.CONTACTS.WHATSAPP}
Twitter: ${this.CONTACTS.TWITTER}
TikTok: ${this.CONTACTS.TIKTOK}
YouTube: ${this.CONTACTS.YOUTUBE}

Submitted via EdgeLinks Support Portal
    `;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `edgelinks-ticket-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    // ============================================================
    // EMAIL UTILITIES
    // ============================================================

    /**
     * Generate email content from ticket
     */
    generateEmailContent(ticket: Partial<SupportTicket>): { subject: string; body: string } {
        const subject = `[Support Ticket] ${ticket.subject || 'New Support Request'}`;

        const body = `
Priority: ${ticket.priority?.toUpperCase() || 'MEDIUM'}
Category: ${ticket.category || 'OTHER'}
Date: ${new Date().toLocaleString()}

${ticket.user_name ? `Name: ${ticket.user_name}\n` : ''}${ticket.user_email ? `Email: ${ticket.user_email}\n` : ''}${ticket.user_phone ? `Phone: ${ticket.user_phone}\n` : ''}
Description:
${ticket.description || 'No description provided'}

---
Submitted via EdgeLinks Support Portal
Contact: ${this.CONTACTS.EMAILS[0]}
    `;

        return {
            subject: encodeURIComponent(subject),
            body: encodeURIComponent(body)
        };
    },

    /**
     * Create mailto link with PDF attachment
     */
    createMailtoWithAttachment(
        to: string,
        subject: string,
        body: string,
        pdfBase64: string,
        filename: string
    ): string {
        // For Gmail, we can use attachments via data URI
        if (to.includes('gmail.com')) {
            // Gmail supports attachments via this format
            return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}&fs=1&attach=${encodeURIComponent(pdfBase64)}`;
        }

        // Fallback to standard mailto
        return `mailto:${to}?subject=${subject}&body=${body}`;
    },

    /**
     * Generate WhatsApp message
     */
    generateWhatsAppMessage(text: string): string {
        const phone = this.CONTACTS.WHATSAPP;
        const message = encodeURIComponent(text);
        return `https://wa.me/${phone}?text=${message}`;
    },

    /**
     * Get contact channels
     */
    getContactChannels() {
        return SUPPORT_CONTACTS;
    }
};