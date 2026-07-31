// ============================================================
// PURE UTILITY FUNCTIONS - NO FIREBASE DEPENDENCIES
// ============================================================

export const referralCodeGenerator = {
    /**
     * Generate referral code from name + uid
     * Format: [name-part][uid-part] (e.g., john1234)
     */
    generateFromUser(fullName: string, uid: string): string {
        const namePart = fullName
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .slice(0, 8);
        const uidPart = uid.slice(-4);
        return `${namePart}${uidPart}`;
    },

    /**
     * Generate random referral code (fallback)
     */
    generateRandom(length: number = 8): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    },

    /**
     * Extract referral code from URL
     */
    extractFromUrl(): { code: string | null; source: string | null } {
        if (typeof window === 'undefined') {
            return { code: null, source: null };
        }
        const params = new URLSearchParams(window.location.search);
        return {
            code: params.get('ref'),
            source: params.get('source')
        };
    },

    /**
     * Validate referral code format
     */
    isValid(code: string): boolean {
        return /^[a-z0-9]{6,12}$/.test(code);
    },

    /**
     * Generate WhatsApp share link
     */
    generateWhatsAppLink(referralCode: string, message?: string): string {
        const baseUrl = window.location.origin;
        const link = `${baseUrl}/signup?ref=${referralCode}&source=whatsapp`;
        const text = message || `Join me on Edgelinks for fast, reliable internet! Use my referral link: ${link}`;
        return `https://wa.me/?text=${encodeURIComponent(text)}`;
    },

    /**
     * Generate Email share link
     */
    generateEmailLink(referralCode: string): string {
        const baseUrl = window.location.origin;
        const link = `${baseUrl}/signup?ref=${referralCode}&source=email`;
        const subject = encodeURIComponent('Join Edgelinks Internet');
        const body = encodeURIComponent(
            `Hi,\n\nI'm using Edgelinks for fast, reliable internet. Join using my referral link and get started!\n\n${link}\n\nThanks!`
        );
        return `mailto:?subject=${subject}&body=${body}`;
    },

    /**
     * Generate SMS message
     */
    generateSMSCode(referralCode: string): string {
        const baseUrl = window.location.origin;
        const link = `${baseUrl}/signup?ref=${referralCode}&source=sms`;
        return `Join Edgelinks Internet! Use my link: ${link}`;
    },

    /**
     * Generate QR code data
     */
    generateQRCodeData(referralCode: string): string {
        const baseUrl = window.location.origin;
        return `${baseUrl}/signup?ref=${referralCode}&source=qr`;
    }
};