// src/dashboards/admin/components/DuplicateHostelCleanup.tsx
import React, { useState, useEffect } from 'react';
import { hostelService } from '@/features/hostels/services/hostelService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Merge, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const DuplicateHostelCleanup = () => {
    const [duplicates, setDuplicates] = useState<{ [key: string]: any[] }>({});
    const [loading, setLoading] = useState(false);
    const [merging, setMerging] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        loadDuplicates();
    }, []);

    const loadDuplicates = async () => {
        setLoading(true);
        try {
            const result = await hostelService.findDuplicateHostels();
            setDuplicates(result);
        } catch (error) {
            console.error('Error loading duplicates:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMerge = async (key: string, hostels: any[]) => {
        if (hostels.length < 2) return;

        setMerging(key);
        try {
            // Keep the one with most signups as target
            const sorted = [...hostels].sort((a, b) =>
                (b.current_signups_count || 0) - (a.current_signups_count || 0)
            );
            const target = sorted[0];

            for (let i = 1; i < sorted.length; i++) {
                await hostelService.mergeDuplicateHostels(sorted[i].id, target.id);
            }

            toast({
                title: 'Success',
                description: `Merged ${hostels.length - 1} duplicates into ${target.name}`,
                variant: 'success'
            });

            loadDuplicates();
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to merge hostels',
                variant: 'destructive'
            });
        } finally {
            setMerging(null);
        }
    };

    return (
        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
            <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-gold-500" />
                    Duplicate Hostel Cleanup
                </CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="text-center py-8">Loading...</div>
                ) : Object.keys(duplicates).length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                        <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                        <p>No duplicate hostels found! Your database is clean.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {Object.entries(duplicates).map(([key, hostels]) => (
                            <Card key={key} className="bg-slate-800/30 border-slate-700">
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h4 className="font-bold text-white">{hostels[0].name}</h4>
                                            <p className="text-xs text-gray-500">{hostels[0].address?.community}</p>
                                        </div>
                                        <Badge className="bg-red-500/20 text-red-400">
                                            {hostels.length} duplicates
                                        </Badge>
                                    </div>

                                    <div className="space-y-2 mb-3">
                                        {hostels.map((hostel, idx) => (
                                            <div key={hostel.id} className="flex items-center justify-between text-sm p-2 bg-slate-900/30 rounded">
                                                <div>
                                                    <span className="text-gray-300">{hostel.name}</span>
                                                    <span className="text-xs text-gray-600 ml-2">({hostel.id.slice(0, 8)}...)</span>
                                                </div>
                                                <Badge className={
                                                    hostel.current_signups_count > 5
                                                        ? 'bg-emerald-500/20 text-emerald-400'
                                                        : 'bg-amber-500/20 text-amber-400'
                                                }>
                                                    {hostel.current_signups_count || 0} signups
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>

                                    <Button
                                        onClick={() => handleMerge(key, hostels)}
                                        disabled={merging === key}
                                        className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900"
                                    >
                                        <Merge className="h-4 w-4 mr-2" />
                                        {merging === key ? 'Merging...' : `Merge into ${hostels[0].name}`}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};