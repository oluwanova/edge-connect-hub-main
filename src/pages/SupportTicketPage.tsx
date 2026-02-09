import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Paperclip, Send, Mail, Download } from 'lucide-react';
import jsPDF from 'jspdf';

const SupportTicketPage: React.FC = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [ticketData, setTicketData] = useState({
        subject: '',
        category: '',
        priority: 'medium',
        description: '',
        attachments: [] as File[]
    });

    // Generate email content
    const generateEmailContent = () => {
        const { subject, category, priority, description } = ticketData;
        const userEmail = "support@edgelinks.com"; // Your support email
        const emailSubject = `[Support Ticket] ${subject}`;

        const body = `
Priority: ${priority.toUpperCase()}
Category: ${category}
Date: ${new Date().toLocaleString()}

Description:
${description}

---

This ticket was submitted via EdgeLinks Support Portal.
    `;

        return { userEmail, emailSubject, body };
    };

    // Generate PDF for download
    const generatePDF = () => {
        const doc = new jsPDF();
        const { subject, category, priority, description } = ticketData;

        doc.setFontSize(16);
        doc.text('EdgeLinks Support Ticket', 20, 20);

        doc.setFontSize(12);
        doc.text(`Subject: ${subject}`, 20, 40);
        doc.text(`Category: ${category}`, 20, 50);
        doc.text(`Priority: ${priority.toUpperCase()}`, 20, 60);
        doc.text(`Date: ${new Date().toLocaleString()}`, 20, 70);

        doc.text('Description:', 20, 90);
        const splitDescription = doc.splitTextToSize(description, 170);
        doc.text(splitDescription, 20, 100);

        doc.save(`edgelinks-support-ticket-${Date.now()}.pdf`);
    };

    // Handle email submission
    const handleEmailSubmit = () => {
        const { userEmail, emailSubject, body } = generateEmailContent();

        // Create mailto link with subject and body
        const mailtoLink = `mailto:${userEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;

        // Open user's default email client
        window.location.href = mailtoLink;

        toast({
            title: 'Email Client Opened',
            description: 'Your ticket details have been prepared. Please review and send the email.',
            variant: 'default',
        });

        // Also generate PDF for user to download
        setTimeout(() => {
            generatePDF();
            toast({
                title: 'Ticket PDF Downloaded',
                description: 'A copy of your ticket has been saved as PDF.',
                variant: 'default',
            });
        }, 1000);
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Basic validation
            if (!ticketData.subject || !ticketData.category || !ticketData.description) {
                throw new Error('Please fill in all required fields');
            }

            // Prepare email
            handleEmailSubmit();

            // Reset form
            setTicketData({
                subject: '',
                category: '',
                priority: 'medium',
                description: '',
                attachments: []
            });

        } catch (error) {
            toast({
                title: 'Submission Failed',
                description: error instanceof Error ? error.message : 'Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        // Limit to 5 files and 10MB each
        const validFiles = files.filter(file => file.size <= 10 * 1024 * 1024);

        if (validFiles.length !== files.length) {
            toast({
                title: 'Some files were skipped',
                description: 'Maximum file size is 10MB',
                variant: 'destructive',
            });
        }

        if (ticketData.attachments.length + validFiles.length > 5) {
            toast({
                title: 'Too many files',
                description: 'Maximum 5 attachments allowed',
                variant: 'destructive',
            });
            return;
        }

        setTicketData(prev => ({
            ...prev,
            attachments: [...prev.attachments, ...validFiles.slice(0, 5 - prev.attachments.length)]
        }));
    };

    const removeAttachment = (index: number) => {
        setTicketData(prev => ({
            ...prev,
            attachments: prev.attachments.filter((_, i) => i !== index)
        }));
    };

    // Handle download ticket as text file
    const downloadTicketAsText = () => {
        const { subject, category, priority, description } = ticketData;
        const content = `EdgeLinks Support Ticket
=======================

Subject: ${subject}
Category: ${category}
Priority: ${priority.toUpperCase()}
Date: ${new Date().toLocaleString()}

Description:
${description}

Attachments: ${ticketData.attachments.length} file(s)
${ticketData.attachments.map((file, i) => `${i + 1}. ${file.name} (${(file.size / 1024).toFixed(1)} KB)`).join('\n')}

---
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
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0A1929] to-[#0A1929]/95 pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back Navigation */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/help')}
                    className="mb-6 text-gold-500 hover:text-gold-400 hover:bg-gold-500/10"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Help Center
                </Button>

                <Card className="border-gold-500/20 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div>
                                <CardTitle className="text-2xl text-white">Submit a Support Ticket</CardTitle>
                                <CardDescription className="text-slate-300">
                                    Fill out the form below. Your ticket will be sent to our support team via email.
                                </CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={downloadTicketAsText}
                                    disabled={!ticketData.subject && !ticketData.description}
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                >
                                    <Download className="h-4 w-4 mr-2" />
                                    Save as Text
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={generatePDF}
                                    disabled={!ticketData.subject && !ticketData.description}
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                >
                                    <Download className="h-4 w-4 mr-2" />
                                    Save as PDF
                                </Button>
                            </div>
                        </div>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6">
                            {/* Subject */}
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-white">
                                    Subject *
                                </label>
                                <Input
                                    id="subject"
                                    placeholder="Briefly describe your issue"
                                    value={ticketData.subject}
                                    onChange={(e) => setTicketData(prev => ({ ...prev, subject: e.target.value }))}
                                    required
                                    className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400"
                                />
                            </div>

                            {/* Category and Priority */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Category *</label>
                                    <Select
                                        value={ticketData.category}
                                        onValueChange={(value) => setTicketData(prev => ({ ...prev, category: value }))}
                                        required
                                    >
                                        <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-600">
                                            <SelectItem value="technical">Technical Issue</SelectItem>
                                            <SelectItem value="billing">Billing & Payments</SelectItem>
                                            <SelectItem value="account">Account Management</SelectItem>
                                            <SelectItem value="feature">Feature Request</SelectItem>
                                            <SelectItem value="bug">Bug Report</SelectItem>
                                            <SelectItem value="hostel">Hostel Related</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Priority</label>
                                    <Select
                                        value={ticketData.priority}
                                        onValueChange={(value) => setTicketData(prev => ({ ...prev, priority: value }))}
                                    >
                                        <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-600">
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                            <SelectItem value="urgent">Urgent</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label htmlFor="description" className="text-sm font-medium text-white">
                                    Description *
                                </label>
                                <Textarea
                                    id="description"
                                    placeholder="Please provide detailed information about your issue. Include steps to reproduce if applicable."
                                    value={ticketData.description}
                                    onChange={(e) => setTicketData(prev => ({ ...prev, description: e.target.value }))}
                                    required
                                    rows={6}
                                    className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 resize-none"
                                />
                                <p className="text-xs text-slate-400">
                                    Include relevant details like error messages, account information, and what you were doing when the issue occurred.
                                </p>
                            </div>

                            {/* Attachments */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white">Attachments (Optional)</label>
                                <div className="flex items-center gap-4">
                                    <Input
                                        type="file"
                                        multiple
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="file-upload"
                                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                                    />
                                    <label
                                        htmlFor="file-upload"
                                        className="flex items-center gap-2 px-4 py-2 bg-gold-500/20 text-gold-400 rounded-lg cursor-pointer hover:bg-gold-500/30 transition-colors"
                                    >
                                        <Paperclip className="h-4 w-4" />
                                        Add Files
                                    </label>
                                    <span className="text-sm text-slate-400">
                                        Max 5 files, 10MB each (PDF, DOC, JPG, PNG, TXT)
                                    </span>
                                </div>

                                {/* File List */}
                                {ticketData.attachments.length > 0 && (
                                    <div className="mt-4 space-y-2">
                                        <p className="text-sm text-slate-300">Attached files:</p>
                                        <div className="space-y-2">
                                            {ticketData.attachments.map((file, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Paperclip className="h-4 w-4 text-slate-400" />
                                                        <div>
                                                            <span className="text-sm text-white block truncate max-w-xs">
                                                                {file.name}
                                                            </span>
                                                            <span className="text-xs text-slate-400">
                                                                {(file.size / 1024).toFixed(1)} KB • {file.type.split('/')[1]?.toUpperCase() || 'FILE'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => removeAttachment(index)}
                                                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                                    >
                                                        Remove
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Email Preview (Collapsible) */}
                            {(ticketData.subject || ticketData.description) && (
                                <div className="mt-6 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
                                    <details className="group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <h4 className="text-sm font-medium text-white">Email Preview</h4>
                                            <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                                        </summary>
                                        <div className="mt-4 p-3 bg-slate-900/50 rounded text-sm">
                                            <div className="space-y-2">
                                                <div className="flex">
                                                    <span className="text-slate-400 w-24">To:</span>
                                                    <span className="text-white">support@edgelinks.com</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="text-slate-400 w-24">Subject:</span>
                                                    <span className="text-white">[Support Ticket] {ticketData.subject}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="text-slate-400 w-24">Body:</span>
                                                    <span className="text-white whitespace-pre-wrap">
                                                        Priority: {ticketData.priority.toUpperCase()}
                                                        Category: {ticketData.category}
                                                        Date: {new Date().toLocaleString()}

                                                        Description:
                                                        {ticketData.description}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </details>
                                </div>
                            )}
                        </CardContent>

                        <CardFooter className="flex flex-col sm:flex-row justify-between gap-4 border-t border-slate-700/50 pt-6">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/help')}
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={downloadTicketAsText}
                                    disabled={!ticketData.subject && !ticketData.description}
                                    className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Save Draft
                                </Button>
                            </div>
                            <Button
                                type="submit"
                                disabled={isSubmitting || !ticketData.subject || !ticketData.category || !ticketData.description}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold w-full sm:w-auto"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Preparing Email...
                                    </>
                                ) : (
                                    <>
                                        <Mail className="mr-2 h-5 w-5" />
                                        Open in Email Client
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>

                {/* Instructions */}
                <div className="mt-8 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
                    <h3 className="text-lg font-semibold text-white mb-2">How it works:</h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                        <li className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-xs flex items-center justify-center mt-0.5">1</div>
                            Fill out the form above with details about your issue
                        </li>
                        <li className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-xs flex items-center justify-center mt-0.5">2</div>
                            Click "Open in Email Client" to open your default email application
                        </li>
                        <li className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-xs flex items-center justify-center mt-0.5">3</div>
                            Review the pre-filled email and add any additional information
                        </li>
                        <li className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-xs flex items-center justify-center mt-0.5">4</div>
                            Send the email to our support team. You'll also receive a copy as PDF/text file
                        </li>
                        <li className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-xs flex items-center justify-center mt-0.5">5</div>
                            Our team will respond to your email within 24-48 hours
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default SupportTicketPage;