import React from 'react';
import { HostelRegistrationForm } from '@/components/HostelRegistrationForm'; // Import the new form

/**
 * Renders the page where a logged-in user registers a new hostel (Cluster Captain flow).
 */
const HostelRegistrationPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-20 p-4 lg:p-12 bg-gray-950 text-white">
            <div className="max-w-xl mx-auto">
                <br />
                <br />
                <br />
            
                <h1 className="text-4xl font-bold text-gold-500 mb-4">Start Your Hostel's Campaign</h1>
                <p className="text-lg text-gray-300 mb-8">
                    You are the Cluster Champion! Enter your hostel details to initiate the campaign and gain dashboard access.
                </p>

                <HostelRegistrationForm /> {/* Render the new form here */}

            </div>
        </div>
    );
};

export default HostelRegistrationPage;