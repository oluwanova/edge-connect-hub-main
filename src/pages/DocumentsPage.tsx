import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, FileText, Download, Eye, Calendar, User, Building2, ArrowLeft } from 'lucide-react';

const DocumentsPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    // Mock documents data
    const documents = [
        {
            id: '1',
            title: 'Tenancy Agreement',
            description: 'Standard tenancy agreement for hostel residents',
            type: 'contract',
            size: '2.4 MB',
            date: '2024-01-15',
            uploadedBy: 'Landlord',
            icon: FileText,
            color: 'text-blue-500 bg-blue-500/10'
        },
        {
            id: '2',
            title: 'Internet Usage Policy',
            description: 'Terms and conditions for internet service usage',
            type: 'policy',
            size: '1.1 MB',
            date: '2024-01-10',
            uploadedBy: 'Admin',
            icon: FileText,
            color: 'text-emerald-500 bg-emerald-500/10'
        },
        {
            id: '3',
            title: 'Payment Receipt - January',
            description: 'Monthly payment receipt for internet services',
            type: 'receipt',
            size: '0.8 MB',
            date: '2024-01-05',
            uploadedBy: 'System',
            icon: FileText,
            color: 'text-purple-500 bg-purple-500/10'
        },
        {
            id: '4',
            title: 'Hostel Rules & Regulations',
            description: 'Complete guide to hostel policies and procedures',
            type: 'guide',
            size: '3.2 MB',
            date: '2023-12-20',
            uploadedBy: 'Landlord',
            icon: FileText,
            color: 'text-amber-500 bg-amber-500/10'
        },
        {
            id: '5',
            title: 'Service Level Agreement',
            description: 'SLA for internet connectivity and support',
            type: 'contract',
            size: '4.1 MB',
            date: '2023-12-15',
            uploadedBy: 'Admin',
            icon: FileText,
            color: 'text-red-500 bg-red-500/10'
        },
        {
            id: '6',
            title: 'Maintenance Schedule',
            description: 'Upcoming maintenance and service windows',
            type: 'schedule',
            size: '1.5 MB',
            date: '2023-12-10',
            uploadedBy: 'System',
            icon: FileText,
            color: 'text-indigo-500 bg-indigo-500/10'
        }
    ];

    const filteredDocuments = documents.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleView = (id: string) => {
        // In a real app, this would open the document
        alert(`Viewing document ${id}. In production, this would open the PDF/document viewer.`);
    };

    const handleDownload = (id: string) => {
        // In a real app, this would download the document
        alert(`Downloading document ${id}. In production, this would trigger a download.`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0A1929] to-[#0A1929]/95 pt-24 pb-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Back Navigation */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/dashboard')}
                    className="mb-6 text-gold-500 hover:text-gold-400 hover:bg-gold-500/10"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Button>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Documents & Resources</h1>
                    <p className="text-slate-300">
                        Access all your important documents, contracts, and resources in one place
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-8">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <Input
                            placeholder="Search documents by title or description..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400"
                        />
                    </div>
                </div>

                {/* Documents Tabs */}
                <Tabs defaultValue="all" className="w-full">
                    <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl mb-6">
                        <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            All Documents
                        </TabsTrigger>
                        <TabsTrigger value="contracts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            Contracts
                        </TabsTrigger>
                        <TabsTrigger value="policies" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            Policies
                        </TabsTrigger>
                        <TabsTrigger value="receipts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            Receipts
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="mt-0">
                        <DocumentsGrid documents={filteredDocuments} onView={handleView} onDownload={handleDownload} />
                    </TabsContent>

                    <TabsContent value="contracts" className="mt-0">
                        <DocumentsGrid
                            documents={filteredDocuments.filter(doc => doc.type === 'contract')}
                            onView={handleView}
                            onDownload={handleDownload}
                        />
                    </TabsContent>

                    <TabsContent value="policies" className="mt-0">
                        <DocumentsGrid
                            documents={filteredDocuments.filter(doc => doc.type === 'policy' || doc.type === 'guide')}
                            onView={handleView}
                            onDownload={handleDownload}
                        />
                    </TabsContent>

                    <TabsContent value="receipts" className="mt-0">
                        <DocumentsGrid
                            documents={filteredDocuments.filter(doc => doc.type === 'receipt')}
                            onView={handleView}
                            onDownload={handleDownload}
                        />
                    </TabsContent>
                </Tabs>

                {/* Quick Stats */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-400">Total Documents</p>
                                    <h3 className="text-2xl font-bold text-white">{documents.length}</h3>
                                </div>
                                <div className="p-3 rounded-lg bg-blue-500/20">
                                    <FileText className="h-6 w-6 text-blue-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-400">Latest Update</p>
                                    <h3 className="text-lg font-bold text-white">15 Jan 2024</h3>
                                </div>
                                <div className="p-3 rounded-lg bg-emerald-500/20">
                                    <Calendar className="h-6 w-6 text-emerald-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-400">Storage Used</p>
                                    <h3 className="text-lg font-bold text-white">13.1 MB</h3>
                                </div>
                                <div className="p-3 rounded-lg bg-purple-500/20">
                                    <Download className="h-6 w-6 text-purple-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

// Documents Grid Component
const DocumentsGrid = ({ documents, onView, onDownload }: {
    documents: any[],
    onView: (id: string) => void,
    onDownload: (id: string) => void
}) => {
    if (documents.length === 0) {
        return (
            <div className="text-center py-12">
                <FileText className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No documents found</h3>
                <p className="text-slate-400">Try adjusting your search criteria</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => {
                const Icon = doc.icon;
                return (
                    <Card key={doc.id} className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-gold-500/30 transition-all duration-300">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className={`p-3 rounded-xl ${doc.color.split(' ')[1]}`}>
                                    <Icon className={`h-6 w-6 ${doc.color.split(' ')[0]}`} />
                                </div>
                                <Badge className="bg-slate-800/50 text-slate-300 text-xs">
                                    {doc.type.toUpperCase()}
                                </Badge>
                            </div>
                            <CardTitle className="text-white mt-4">{doc.title}</CardTitle>
                            <CardDescription className="text-slate-400">{doc.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">Size:</span>
                                    <span className="text-white">{doc.size}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">Date:</span>
                                    <span className="text-white">{doc.date}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">Uploaded by:</span>
                                    <span className="text-white flex items-center gap-1">
                                        {doc.uploadedBy === 'Landlord' ? <Building2 className="h-3 w-3" /> :
                                            doc.uploadedBy === 'Admin' ? <User className="h-3 w-3" /> :
                                                <FileText className="h-3 w-3" />}
                                        {doc.uploadedBy}
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                                onClick={() => onView(doc.id)}
                            >
                                <Eye className="mr-2 h-4 w-4" />
                                View
                            </Button>
                            <Button
                                className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                onClick={() => onDownload(doc.id)}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Download
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    );
};

export default DocumentsPage;