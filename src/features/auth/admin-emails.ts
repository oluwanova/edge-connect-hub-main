// Admin email addresses - these users will automatically get admin role
// Add your actual admin emails here
export const ADMIN_EMAILS = [
    'sobosamuel@edgelinks.biz',
    'edgelinks@gmail.com',
    // Add more admin emails as needed
];

// Helper function to check if an email is admin
export const isAdminEmail = (email: string): boolean => {
    return ADMIN_EMAILS.includes(email.toLowerCase());
};