import { toast } from '@/hooks/use-toast';

// ============================================================
// FIREBASE ERROR CODES TO USER-FRIENDLY MESSAGES
// ============================================================

export const FirebaseErrorMap: Record<string, string> = {
    // Auth Errors
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled. Please contact support.',
    'auth/user-not-found': 'No account found with this email address.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/email-already-in-use': 'An account already exists with this email address.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/account-exists-with-different-credential': 'An account already exists with the same email but different sign-in method.',
    'auth/auth-domain-config-required': 'Authentication configuration is missing.',
    'auth/cancelled-popup-request': 'Only one popup request allowed at a time.',
    'auth/popup-blocked': 'Popup was blocked by your browser. Please allow popups.',
    'auth/popup-closed-by-user': 'Sign-in popup was closed before completion.',
    'auth/unauthorized-domain': 'This domain is not authorized for OAuth operations.',
    'auth/invalid-verification-code': 'Invalid verification code. Please try again.',
    'auth/invalid-verification-id': 'Invalid verification ID. Please request a new code.',

    // Firestore Errors
    'permission-denied': 'You don\'t have permission to perform this action.',
    'unauthenticated': 'Please sign in to continue.',
    'not-found': 'The requested resource was not found.',
    'already-exists': 'This resource already exists.',
    'resource-exhausted': 'Rate limit exceeded. Please try again later.',
    'failed-precondition': 'Operation failed. Please try again.',
    'aborted': 'Operation was aborted.',
    'out-of-range': 'Invalid value provided.',
    'unimplemented': 'This operation is not implemented.',
    'internal': 'An internal error occurred. Please try again.',
    'unavailable': 'Service is currently unavailable. Please try again later.',
    'data-loss': 'Unrecoverable data loss or corruption.',

    // Network Errors
    'network-request-failed': 'Network connection failed. Please check your internet.',
    'timeout': 'Request timed out. Please try again.',

    // Custom Errors
    'required-field': 'Please fill in all required fields.',
    'invalid-phone': 'Please enter a valid phone number.',
    'password-mismatch': 'Passwords do not match.',
    'weak-password': 'Password must be at least 6 characters.',
    'invalid-referral': 'Invalid referral code.',
    'hostel-not-found': 'Hostel not found.',
    'user-not-found': 'User not found.',
    'already-joined': 'You have already joined this hostel.',
    'campaign-ended': 'This campaign has ended.',
    'verification-required': 'Please verify your account first.'
};

// ============================================================
// ERROR HANDLER FUNCTIONS
// ============================================================

/**
 * Handle Firebase error and return user-friendly message
 */
export const handleFirebaseError = (error: any): string => {
    console.error('Error:', error);

    // Extract error code
    const code = error?.code || error?.message || 'unknown-error';

    // Return mapped message or default
    return FirebaseErrorMap[code] || 'An unexpected error occurred. Please try again.';
};

/**
 * Handle form validation error
 */
export const handleFormError = (error: any): void => {
    const message = handleFirebaseError(error);
    toast({
        title: 'Validation Error',
        description: message,
        variant: 'destructive'
    });
};

/**
 * Handle API/Network error
 */
export const handleApiError = (error: any, customMessage?: string): void => {
    const message = customMessage || handleFirebaseError(error);
    toast({
        title: 'Error',
        description: message,
        variant: 'destructive'
    });
};

/**
 * Handle success message
 */
export const handleSuccess = (message: string): void => {
    toast({
        title: 'Success',
        description: message,
        variant: 'success'
    });
};

// ============================================================
// VALIDATION FUNCTIONS
// ============================================================

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

/**
 * Validate phone number (Nigerian format)
 */
export const validatePhoneNumber = (phone: string): boolean => {
    // Remove all non-digits
    const cleaned = phone.replace(/\D/g, '');

    // Check Nigerian formats: 080..., 070..., 090..., +234...
    return (
        /^0[789]\d{9}$/.test(cleaned) || // 08012345678
        /^234[789]\d{9}$/.test(cleaned) || // 2348012345678
        /^\+234[789]\d{9}$/.test(phone.replace(/\s/g, '')) // +2348012345678
    );
};

/**
 * Validate password strength
 */
export const validatePassword = (password: string): { valid: boolean; message: string } => {
    if (password.length < 6) {
        return { valid: false, message: 'Password must be at least 6 characters' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number' };
    }
    return { valid: true, message: 'Password is strong' };
};

/**
 * Validate referral code format
 */
export const validateReferralCode = (code: string): boolean => {
    return /^[a-z0-9]{6,12}$/.test(code);
};

/**
 * Validate URL
 */
export const validateUrl = (url: string): boolean => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

// ============================================================
// FORMATTING FUNCTIONS
// ============================================================

/**
 * Format phone number to Nigerian format
 */
export const formatPhoneNumber = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.startsWith('234') && cleaned.length === 13) {
        return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`;
    }

    if (cleaned.startsWith('0') && cleaned.length === 11) {
        return `+234 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    }

    return phone;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number = 100): string => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
};

/**
 * Capitalize first letter
 */
export const capitalizeFirst = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Format currency (NGN)
 */
export const formatCurrency = (amount: number): string => {
    return `₦${amount.toLocaleString()}`;
};

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return date.toLocaleDateString();
};