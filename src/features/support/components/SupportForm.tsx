import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supportService } from '../services/supportService';
import {
    SupportTicket,
    TICKET_CATEGORIES,
    TICKET_PRIORITIES,
    SUPPORT_CONTACTS
} from '../types/support.types';
import {
    Loader2,
    Mail,
    Phone,
    MessageSquare,
    Twitter,
    Video,
    Youtube,
    Download,
    FileText,
    Paperclip,
    Send,
    AlertCircle,
    CheckCircle,
    HelpCircle,
    ArrowLeft,
    ExternalLink,
    MessageCircle,
    FileDown,
    Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';

// Icon mapping
const IconComponents: any = {
    Mail,
    Phone,
    MessageSquare,
    Twitter,
    Video,
    Youtube,
    MessageCircle
};

interface SupportFormProps {
    initialData?: Partial<SupportTicket>;
    onSuccess?: () => void;
    onCancel?: () => void;
    showBackButton?: boolean;
}

export const SupportForm: React.FC<SupportFormProps> = ({
    initialData,
    onSuccess,
    onCancel,
    showBackButton = true
}) => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { userData } = useAuth();

    const [loading, setLoading] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [attachments, setAttachments] = useState<File[]>([]);

    const [formData, setFormData] = useState<Partial<SupportTicket>>({
        subject: initialData?.subject || '',
        category: initialData?.category || 'technical',
        priority: initialData?.priority || 'medium',
        description: initialData?.description || '',
        user_name: userData?.full_name || '',
        user_email: userData?.email || '',
        user_phone: userData?.phone || ''
    });

    // ============================================================
    // HANDLERS
    // ============================================================

    const handleInputChange = (field: keyof SupportTicket, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);

        // Limit to 5 files and 10MB each
        const validFiles = files.filter(file => file.size <= 10 * 1024 * 1024);

        if (validFiles.length !== files.length) {
            toast({
                title: 'Some files were skipped',
                description: 'Maximum file size is 10MB',
                variant: 'destructive'
            });
        }

        if (attachments.length + validFiles.length > 5) {
            toast({
                title: 'Too many files',
                description: 'Maximum 5 attachments allowed',
                variant: 'destructive'
            });
            return;
        }

        setAttachments(prev => [...prev, ...validFiles]);
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.subject || !formData.category || !formData.description) {
            toast({
                title: 'Missing Fields',
                description: 'Please fill in all required fields',
                variant: 'destructive'
            });
            return;
        }

        setLoading(true);

        try {
            // Submit ticket - THIS SENDS TO EMAIL, NOT DATABASE
            const result = await supportService.submitTicket(formData);

            toast({
                title: 'Ticket Prepared!',
                description: result.message,
                variant: 'success'
            });

            // Reset form
            setFormData({
                subject: '',
                category: 'technical',
                priority: 'medium',
                description: '',
                user_name: userData?.full_name || '',
                user_email: userData?.email || '',
                user_phone: userData?.phone || ''
            });
            setAttachments([]);

            if (onSuccess) {
                onSuccess();
            }

        } catch (error) {
            console.error('Error submitting ticket:', error);
            toast({
                title: 'Submission Failed',
                description: error instanceof Error ? error.message : 'An error occurred',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPDF = () => {
        supportService.downloadTicketPDF(formData);
        toast({
            title: 'PDF Downloaded',
            description: 'Ticket saved as PDF',
            variant: 'success'
        });
    };

    const handleDownloadText = () => {
        supportService.downloadTicketAsText(formData);
        toast({
            title: 'Text File Downloaded',
            description: 'Ticket saved as text file',
            variant: 'success'
        });
    };

    const handleContactChannel = (link: string) => {
        window.open(link, '_blank');
    };

    // ============================================================
    // RENDER
    // ============================================================

    return (
        <div className="space-y-8">
            {/* Main Form Card */}
            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {showBackButton && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => navigate('/help')}
                                    className="text-gray-400 hover:text-white"
                                >
                                    <ArrowLeft className="h-5 w-5" />
                                </Button>
                            )}
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <HelpCircle className="h-6 w-6 text-gold-500" />
                            </div>
                            <div>
                                <CardTitle className="text-white text-2xl">Submit Support Ticket</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Your request will be sent directly to our support team
                                </CardDescription>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleDownloadPDF}
                                disabled={!formData.subject && !formData.description}
                                className="border-slate-700 text-gray-300 hover:bg-slate-700"
                            >
                                <FileDown className="h-4 w-4 mr-2" />
                                PDF
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleDownloadText}
                                disabled={!formData.subject && !formData.description}
                                className="border-slate-700 text-gray-300 hover:bg-slate-700"
                            >
                                <FileText className="h-4 w-4 mr-2" />
                                TXT
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setShowPreview(!showPreview)}
                                className="border-slate-700 text-gray-300 hover:bg-slate-700"
                            >
                                <Eye className="h-4 w-4 mr-2" />
                                Preview
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Subject */}
                        <div className="space-y-2">
                            <Label className="text-white font-medium">
                                Subject <span className="text-red-400">*</span>
                            </Label>
                            <Input
                                value={formData.subject}
                                onChange={(e) => handleInputChange('subject', e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white"
                                placeholder="Briefly describe your issue"
                                required
                            />
                        </div>

                        {/* Category & Priority */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Category <span className="text-red-400">*</span>
                                </Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(value) => handleInputChange('category', value)}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700">
                                        {TICKET_CATEGORIES.map((cat) => (
                                            <SelectItem key={cat.value} value={cat.value}>
                                                {cat.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-white font-medium">Priority</Label>
                                <Select
                                    value={formData.priority}
                                    onValueChange={(value) => handleInputChange('priority', value)}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue placeholder="Select priority" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700">
                                        {TICKET_PRIORITIES.map((pri) => (
                                            <SelectItem key={pri.value} value={pri.value}>
                                                {pri.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label className="text-white font-medium">
                                Description <span className="text-red-400">*</span>
                            </Label>
                            <Textarea
                                value={formData.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                className="bg-slate-800 border-slate-700 text-white min-h-[150px]"
                                placeholder="Please provide detailed information about your issue..."
                                required
                            />
                        </div>

                        {/* Contact Info (Pre-filled from auth) */}
                        <div className="space-y-4 pt-4 border-t border-slate-800">
                            <h3 className="text-sm font-bold text-gold-500 uppercase tracking-wider">
                                Your Contact Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Name</Label>
                                    <Input
                                        value={formData.user_name}
                                        onChange={(e) => handleInputChange('user_name', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Email</Label>
                                    <Input
                                        type="email"
                                        value={formData.user_email}
                                        onChange={(e) => handleInputChange('user_email', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Phone</Label>
                                    <Input
                                        type="tel"
                                        value={formData.user_phone}
                                        onChange={(e) => handleInputChange('user_phone', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white"
                                        placeholder="+234..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Attachments */}
                        <div className="space-y-2 pt-4 border-t border-slate-800">
                            <Label className="text-white font-medium">Attachments (Optional)</Label>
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
                                <span className="text-sm text-gray-500">
                                    Max 5 files, 10MB each
                                </span>
                            </div>

                            {/* File List */}
                            {attachments.length > 0 && (
                                <div className="mt-4 space-y-2">
                                    {attachments.map((file, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Paperclip className="h-4 w-4 text-gray-500" />
                                                <div>
                                                    <p className="text-sm text-white">{file.name}</p>
                                                    <p className="text-xs text-gray-500">
                                                        {(file.size / 1024).toFixed(1)} KB
                                                    </p>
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
                            )}
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-slate-800">
                            {onCancel && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={onCancel}
                                    className="border-slate-700 text-gray-300"
                                >
                                    Cancel
                                </Button>
                            )}
                            <Button
                                type="submit"
                                disabled={loading}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Preparing...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4 mr-2" />
                                        Submit Ticket
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Email Preview */}
            {showPreview && (formData.subject || formData.description) && (
                <Card className="bg-slate-900/50 border-slate-800">
                    <CardHeader>
                        <CardTitle className="text-white text-lg flex items-center gap-2">
                            <Mail className="h-5 w-5 text-gold-500" />
                            Email Preview
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="p-4 bg-slate-800/30 rounded-lg font-mono text-sm">
                            <div className="space-y-2">
                                <div className="flex">
                                    <span className="text-gray-500 w-24">To:</span>
                                    <span className="text-white">{supportService.CONTACTS.EMAILS.join(', ')}</span>
                                </div>
                                <div className="flex">
                                    <span className="text-gray-500 w-24">Subject:</span>
                                    <span className="text-white">[Support Ticket] {formData.subject}</span>
                                </div>
                                <div className="flex">
                                    <span className="text-gray-500 w-24">Priority:</span>
                                    <span className={`text-${formData.priority === 'urgent' ? 'red' :
                                            formData.priority === 'high' ? 'orange' :
                                                formData.priority === 'medium' ? 'yellow' : 'blue'
                                        }-400 uppercase`}>
                                        {formData.priority}
                                    </span>
                                </div>
                                <div className="flex">
                                    <span className="text-gray-500 w-24">Category:</span>
                                    <span className="text-white">{formData.category}</span>
                                </div>
                                <div className="pt-4">
                                    <span className="text-gray-500">Description:</span>
                                    <p className="text-white whitespace-pre-wrap mt-2">
                                        {formData.description}
                                    </p>
                                </div>
                                {formData.user_name && (
                                    <div className="pt-4 text-gray-400">
                                        From: {formData.user_name} {formData.user_email && `<${formData.user_email}>`}
                                    </div>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Contact Channels - YOUR PERSONAL CONTACTS */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                        <MessageCircle className="h-5 w-5 text-gold-500" />
                        Reach Us Directly
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                        Prefer instant contact? Use these channels
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {SUPPORT_CONTACTS.map((channel) => {
                            const Icon = IconComponents[channel.icon] || Mail;
                            return (
                                <Button
                                    key={channel.id}
                                    variant="outline"
                                    onClick={() => handleContactChannel(channel.link)}
                                    className="h-auto py-4 flex flex-col items-center gap-2 border-slate-700 hover:border-gold-500/30 hover:bg-gold-500/10"
                                >
                                    <Icon className={`h-6 w-6 text-${channel.color}-500`} />
                                    <span className="text-xs font-medium text-white">{channel.name}</span>
                                    <span className="text-[10px] text-gray-500 truncate max-w-full">
                                        {channel.primary}
                                    </span>
                                    <Badge variant="outline" className="text-[8px] border-slate-600">
                                        {channel.action}
                                    </Badge>
                                </Button>
                            );
                        })}
                    </div>

                    <div className="mt-6 p-4 bg-gradient-to-r from-gold-500/5 to-transparent border border-gold-500/20 rounded-lg">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-gold-500" />
                            <div>
                                <p className="text-sm text-white">
                                    <span className="font-bold">All requests are routed to:</span> {supportService.CONTACTS.EMAILS.join(', ')}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    Forms and tickets are sent via email, not stored in database. PDF copies are generated for your records.
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};