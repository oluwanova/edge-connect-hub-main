// src/dashboards/admin/components/HostelMergeTool.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hostelService } from '@/features/hostels/services/hostelService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { AlertCircle, CheckCircle, Merge, Eye, Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

// ============================================================
// SIMPLE SIMILARITY CHECK (80% threshold)
// ============================================================
const calculateSimilarity = (a: string, b: string): number => {
    if (!a || !b) return 0;
    const s1 = a.toUpperCase();
    const s2 = b.toUpperCase();
    if (s1 === s2) return 1;

    // Levenshtein distance for typos
    const matrix = [];
    for (let i = 0; i <= s2.length; i++) matrix[i] = [i];
    for (let j = 0; j <= s1.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= s2.length; i++) {
        for (let j = 1; j <= s1.length; j++) {
            if (s2.charAt(i - 1) === s1.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    const distance = matrix[s2.length][s1.length];
    const maxLength = Math.max(s1.length, s2.length);
    return 1 - (distance / maxLength);
};

// ============================================================
// MANUAL MERGE DIALOG - SELECT ANY HOSTELS
// ============================================================
interface ManualMergeDialogProps {
    isOpen: boolean;
    onClose: () => void;
    hostels: any[];
    onMerge: (selectedIds: string[]) => Promise<void>;
}

const ManualMergeDialog: React.FC<ManualMergeDialogProps> = ({
    isOpen,
    onClose,
    hostels,
    onMerge
}) => {
    const [selectedHostels, setSelectedHostels] = useState<Set<string>>(new Set());
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (isOpen) setSelectedHostels(new Set());
    }, [isOpen]);

    const toggleHostel = (id: string) => {
        const newSet = new Set(selectedHostels);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedHostels(newSet);
    };

    const handleMerge = async () => {
        if (selectedHostels.size < 2) {
            toast({ title: 'Cannot Merge', description: 'Select at least 2 hostels', variant: 'destructive' });
            return;
        }
        setIsProcessing(true);
        try {
            await onMerge(Array.from(selectedHostels));
            onClose();
        } finally {
            setIsProcessing(false);
        }
    };

    const totalUsers = Array.from(selectedHostels).reduce((sum, id) => {
        const h = hostels.find(h => h.id === id);
        return sum + (h?.current_signups_count || 0);
    }, 0);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Manual Hostel Merge</DialogTitle>
                    <DialogDescription>Select any hostels to merge (2 or more)</DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    <div className="mb-3 flex justify-between">
                        <Badge className="bg-gold-500/20 text-gold-400">{selectedHostels.size} selected</Badge>
                        <Badge className="bg-blue-500/20 text-blue-400">{totalUsers} users</Badge>
                    </div>

                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {hostels.map(h => (
                            <div
                                key={h.id}
                                onClick={() => toggleHostel(h.id)}
                                className={`p-3 rounded-lg border cursor-pointer flex items-start gap-3 ${selectedHostels.has(h.id) ? 'bg-gold-500/10 border-gold-500' : 'bg-slate-800/30 border-slate-700'
                                    }`}
                            >
                                <Checkbox checked={selectedHostels.has(h.id)} className="mt-1" />
                                <div className="flex-1">
                                    <div className="font-bold">{h.name}</div>
                                    <div className="text-xs text-gray-400">
                                        ID: {h.id.slice(0, 8)} • {h.address?.community || 'No location'} • {h.current_signups_count || 0} users
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleMerge} disabled={selectedHostels.size < 2 || isProcessing}>
                        {isProcessing ? 'Merging...' : `Merge ${selectedHostels.size} Hostels`}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export const HostelMergeTool = () => {
    const { toast } = useToast();
    const [allHostels, setAllHostels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [manualMergeOpen, setManualMergeOpen] = useState(false);

    useEffect(() => { loadHostels(); }, []);

    const loadHostels = async () => {
        setLoading(true);
        try {
            const hostels = await hostelService.getAllHostels();
            setAllHostels(hostels);
        } catch (error) {
            toast({ title: 'Error', description: 'Failed to load hostels', variant: 'destructive' });
        } finally {
            setLoading(false);
        }
    };

    const handleManualMerge = async (selectedIds: string[]) => {
        try {
            const selected = allHostels.filter(h => selectedIds.includes(h.id));
            const sorted = [...selected].sort((a, b) => (b.current_signups_count || 0) - (a.current_signups_count || 0));
            const target = sorted[0];

            for (let i = 1; i < sorted.length; i++) {
                await hostelService.mergeHostels(sorted[i].id, target.id);
            }

            toast({ title: 'Success', description: `Merged ${sorted.length - 1} hostels into ${target.name}`, variant: 'success' });
            await loadHostels();
        } catch (error) {
            toast({ title: 'Error', description: 'Merge failed', variant: 'destructive' });
        }
    };

    const filteredHostels = searchTerm
        ? allHostels.filter(h =>
            h.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            h.address?.community?.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : allHostels;

    if (loading) return <Card><CardContent className="p-12 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></CardContent></Card>;

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>Hostel Merge Tool</CardTitle>
                        <div className="flex gap-2">
                            <Input
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-64 bg-slate-800 border-slate-700"
                            />
                            <Button onClick={() => setManualMergeOpen(true)} className="bg-gold-500 text-slate-900">
                                <Merge className="h-4 w-4 mr-2" /> Manual Merge
                            </Button>
                            <Button variant="outline" onClick={loadHostels}>Refresh</Button>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid gap-4">
                {filteredHostels.map(h => (
                    <Card key={h.id} className="bg-slate-900/50 border-slate-800">
                        <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{h.name}</h3>
                                    <p className="text-sm text-gray-500">{h.address?.community} • {h.current_signups_count || 0} users</p>
                                </div>
                                <Button variant="ghost" onClick={() => window.open(`/hostel/${h.id}`)}>
                                    <Eye className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <ManualMergeDialog
                isOpen={manualMergeOpen}
                onClose={() => setManualMergeOpen(false)}
                hostels={allHostels}
                onMerge={handleManualMerge}
            />
        </div>
    );
};