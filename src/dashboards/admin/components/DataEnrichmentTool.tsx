// src/dashboards/admin/components/DataEnrichmentTool.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hostelService } from '@/features/hostels/services/hostelService';
import { userService } from '@/features/users/services/userService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    AlertCircle,
    CheckCircle,
    Eye,
    Search,
    Loader2,
    Building2,
    Users,
    Crown,
    Key,
    ClipboardCheck,
    Edit,
    Save,
    X,
    Phone,
    Mail,
    MapPin,
    Home,
    UserCircle,
    Shield,
    Briefcase,
    Wallet
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ============================================================
// TYPES
// ============================================================
interface MissingField {
    field: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'select' | 'number';
    options?: { value: string; label: string }[];
    required?: boolean;
}

interface EntityWithMissingFields {
    id: string;
    name: string;
    type: 'hostel' | 'user' | 'champion' | 'landlord' | 'caretaker';
    missingFields: MissingField[];
    data: any;
}

// ============================================================
// MISSING FIELDS CONFIGURATION
// ============================================================
const MISSING_FIELDS_CONFIG = {
    hostel: [
        { field: 'address.community', label: 'Community', type: 'text' },
        { field: 'address.state', label: 'State', type: 'text' },
        { field: 'total_rooms', label: 'Total Rooms', type: 'number' },
        { field: 'caretaker_name', label: 'Caretaker Name', type: 'text' },
        { field: 'caretaker_phone', label: 'Caretaker Phone', type: 'tel' },
        { field: 'school_id', label: 'School/University', type: 'text' }
    ],
    user: [
        { field: 'phone', label: 'Phone Number', type: 'tel' },
        { field: 'current_room_number', label: 'Room Number', type: 'text' },
        { field: 'current_hostel_id', label: 'Hostel', type: 'select' }
    ],
    champion: [
        { field: 'phone', label: 'Phone Number', type: 'tel' },
        { field: 'current_hostel_id', label: 'Hostel', type: 'select' }
    ],
    landlord: [
        { field: 'phone', label: 'Phone Number', type: 'tel' },
        { field: 'email', label: 'Email', type: 'email' }
    ],
    caretaker: [
        { field: 'phone', label: 'Phone Number', type: 'tel' },
        { field: 'email', label: 'Email', type: 'email' }
    ]
};

// ============================================================
// EDIT DIALOG COMPONENT - FIXED
// ============================================================
interface EditDialogProps {
    isOpen: boolean;
    onClose: () => void;
    entity: EntityWithMissingFields | null;
    hostels?: any[];
    onSave: (id: string, updates: Record<string, any>) => Promise<void>;
}

const EditDialog: React.FC<EditDialogProps> = ({
    isOpen,
    onClose,
    entity,
    hostels = [],
    onSave
}) => {
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (entity) {
            const initial: Record<string, any> = {};
            entity.missingFields.forEach(field => {
                // Handle nested fields (e.g., "address.community")
                const parts = field.field.split('.');
                if (parts.length > 1) {
                    let value = entity.data;
                    for (const part of parts) {
                        value = value?.[part];
                    }
                    initial[field.field] = value || '';
                } else {
                    initial[field.field] = entity.data[field.field] || '';
                }
            });
            setFormData(initial);
        }
    }, [entity]);

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        if (!entity) return;
        setSaving(true);
        try {
            await onSave(entity.id, formData);
            onClose();
        } finally {
            setSaving(false);
        }
    };

    if (!entity) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Edit className="h-5 w-5 text-gold-500" />
                        Edit {entity.name}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Update missing or incorrect information below
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    {entity.missingFields.map(field => {
                        // FIXED: Select field with proper empty value handling
                        if (field.type === 'select' && field.field === 'current_hostel_id') {
                            return (
                                <div key={field.field}>
                                    <Label className="text-white mb-2 block">{field.label}</Label>
                                    <Select
                                        value={formData[field.field] || 'none'}
                                        onValueChange={(v) => handleChange(field.field, v === 'none' ? '' : v)}
                                    >
                                        <SelectTrigger className="bg-slate-800 border-slate-700">
                                            <SelectValue placeholder="Select hostel" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-700">
                                            <SelectItem value="none">None</SelectItem>
                                            {hostels.map(h => (
                                                <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            );
                        }

                        return (
                            <div key={field.field}>
                                <Label className="text-white mb-2 block">{field.label}</Label>
                                <Input
                                    type={field.type}
                                    value={formData[field.field] || ''}
                                    onChange={(e) => handleChange(field.field, e.target.value)}
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                        );
                    })}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSave} disabled={saving} className="bg-gold-500 text-slate-900">
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// ============================================================
// MAIN DATA ENRICHMENT TOOL
// ============================================================
export const DataEnrichmentTool = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    
    const [loading, setLoading] = useState(true);
    const [hostels, setHostels] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [entitiesWithMissingFields, setEntitiesWithMissingFields] = useState<EntityWithMissingFields[]>([]);
    const [filteredEntities, setFilteredEntities] = useState<EntityWithMissingFields[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState<string>('all');
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<EntityWithMissingFields | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        // Filter entities based on search and type
        let filtered = entitiesWithMissingFields;
        
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(e => 
                e.name.toLowerCase().includes(term) ||
                e.id.toLowerCase().includes(term)
            );
        }
        
        if (selectedType !== 'all') {
            filtered = filtered.filter(e => e.type === selectedType);
        }
        
        setFilteredEntities(filtered);
    }, [entitiesWithMissingFields, searchTerm, selectedType]);

    const loadData = async () => {
        setLoading(true);
        try {
            // Load all hostels
            const allHostels = await hostelService.getAllHostels();
            setHostels(allHostels);

            // Load all users
            const allUsers = await userService.getAllUsers();
            setUsers(allUsers);

            // Analyze missing fields
            const missing: EntityWithMissingFields[] = [];

            // Check hostels
            allHostels.forEach(hostel => {
                const missingFields = MISSING_FIELDS_CONFIG.hostel.filter(field => {
                    const parts = field.field.split('.');
                    let value = hostel;
                    for (const part of parts) {
                        value = value?.[part];
                    }
                    return !value || value === '';
                });

                if (missingFields.length > 0) {
                    missing.push({
                        id: hostel.id,
                        name: hostel.name,
                        type: 'hostel',
                        missingFields,
                        data: hostel
                    });
                }
            });

            // Check users and stakeholders
            allUsers.forEach(user => {
                // Determine user type
                let userType: 'user' | 'champion' | 'landlord' | 'caretaker' = 'user';
                if (user.roles?.is_champion) userType = 'champion';
                if (user.roles?.is_landlord) userType = 'landlord';
                if (user.roles?.is_caretaker) userType = 'caretaker';

                const config = MISSING_FIELDS_CONFIG[userType as keyof typeof MISSING_FIELDS_CONFIG] || MISSING_FIELDS_CONFIG.user;
                
                const missingFields = config.filter(field => {
                    if (field.field === 'current_hostel_id') {
                        return !user.current_hostel_id;
                    }
                    return !user[field.field];
                });

                if (missingFields.length > 0) {
                    missing.push({
                        id: user.uid,
                        name: user.full_name || user.email || 'Unknown',
                        type: userType,
                        missingFields,
                        data: user
                    });
                }
            });

            setEntitiesWithMissingFields(missing);

            toast({
                title: 'Data Loaded',
                description: `Found ${missing.length} entities with missing fields`,
                variant: 'success'
            });

        } catch (error) {
            console.error('Error loading data:', error);
            toast({
                title: 'Error',
                description: 'Failed to load data',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (id: string, updates: Record<string, any>) => {
        try {
            const entity = entitiesWithMissingFields.find(e => e.id === id);
            if (!entity) return;

            if (entity.type === 'hostel') {
                // Update hostel
                const updateData: Record<string, any> = {};
                Object.entries(updates).forEach(([key, value]) => {
                    if (key.startsWith('address.')) {
                        const addressField = key.replace('address.', '');
                        if (!updateData.address) updateData.address = {};
                        updateData.address[addressField] = value;
                    } else {
                        updateData[key] = value;
                    }
                });
                await hostelService.updateHostel(id, updateData);
            } else {
                // Update user
                await userService.updateUser(id, updates);
            }

            toast({
                title: 'Success',
                description: 'Entity updated successfully',
                variant: 'success'
            });

            // Reload data
            await loadData();

        } catch (error) {
            console.error('Error saving:', error);
            toast({
                title: 'Error',
                description: 'Failed to update',
                variant: 'destructive'
            });
            throw error;
        }
    };

    const getTypeIcon = (type: string) => {
        switch(type) {
            case 'hostel': return <Building2 className="h-4 w-4 text-blue-400" />;
            case 'champion': return <Crown className="h-4 w-4 text-amber-400" />;
            case 'landlord': return <Key className="h-4 w-4 text-purple-400" />;
            case 'caretaker': return <ClipboardCheck className="h-4 w-4 text-emerald-400" />;
            default: return <UserCircle className="h-4 w-4 text-gray-400" />;
        }
    };

    const getTypeBadge = (type: string) => {
        const styles = {
            hostel: 'bg-blue-500/20 text-blue-400',
            champion: 'bg-amber-500/20 text-amber-400',
            landlord: 'bg-purple-500/20 text-purple-400',
            caretaker: 'bg-emerald-500/20 text-emerald-400',
            user: 'bg-gray-500/20 text-gray-400'
        };
        return styles[type as keyof typeof styles] || styles.user;
    };

    if (loading) {
        return (
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-12 text-center">
                    <Loader2 className="h-8 w-8 text-gold-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading data...</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-gold-500" />
                            <CardTitle className="text-white">Data Enrichment Tool</CardTitle>
                            <Badge className="bg-gold-500/20 text-gold-400 ml-2">
                                {entitiesWithMissingFields.length} Need Attention
                            </Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Select value={selectedType} onValueChange={setSelectedType}>
                                <SelectTrigger className="w-40 bg-slate-800 border-slate-700">
                                    <SelectValue placeholder="Filter by type" />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-800 border-slate-700">
                                    <SelectItem value="all">All Types</SelectItem>
                                    <SelectItem value="hostel">Hostels</SelectItem>
                                    <SelectItem value="champion">Champions</SelectItem>
                                    <SelectItem value="landlord">Landlords</SelectItem>
                                    <SelectItem value="caretaker">Caretakers</SelectItem>
                                    <SelectItem value="user">Users</SelectItem>
                                </SelectContent>
                            </Select>

                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                <Input
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search by name or ID..."
                                    className="pl-10 bg-slate-800 border-slate-700 text-white w-64"
                                />
                            </div>

                            <Button
                                onClick={loadData}
                                variant="outline"
                                className="border-slate-700 text-gray-400"
                            >
                                <Loader2 className="h-4 w-4 mr-2" />
                                Refresh
                            </Button>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            {filteredEntities.length === 0 ? (
                <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-12 text-center">
                        <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">All Data Complete!</h3>
                        <p className="text-gray-400">No missing fields found.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {filteredEntities.map(entity => (
                        <Card key={`${entity.type}-${entity.id}`} className="bg-slate-900/50 border-slate-800">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-3">
                                            {getTypeIcon(entity.type)}
                                            <h3 className="font-bold text-white text-lg">{entity.name}</h3>
                                            <Badge className={getTypeBadge(entity.type)}>
                                                {entity.type.toUpperCase()}
                                            </Badge>
                                            <Badge className="bg-slate-800 text-gray-400">
                                                ID: {entity.id.slice(0, 8)}...
                                            </Badge>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {entity.missingFields.map(field => (
                                                <div key={field.field} className="bg-slate-800/30 p-2 rounded-lg">
                                                    <p className="text-[10px] text-gray-500 mb-1">{field.label}</p>
                                                    <p className="text-xs text-amber-400 font-bold">MISSING</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 ml-4">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedEntity(entity);
                                                setEditDialogOpen(true);
                                            }}
                                            className="border-gold-500/30 text-gold-500"
                                        >
                                            <Edit className="h-4 w-4 mr-2" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                if (entity.type === 'hostel') {
                                                    window.open(`/hostel/${entity.id}`, '_blank');
                                                } else {
                                                    // Navigate to user profile (you'll need to implement this route)
                                                    navigate(`/admin/users/${entity.id}`);
                                                }
                                            }}
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Edit Dialog */}
            <EditDialog
                isOpen={editDialogOpen}
                onClose={() => setEditDialogOpen(false)}
                entity={selectedEntity}
                hostels={hostels}
                onSave={handleSave}
            />
        </div>
    );
};