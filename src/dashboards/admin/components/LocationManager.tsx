// src/dashboards/admin/components/LocationManager.tsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { locationService } from '@/features/locations/services/locationService';
import { Location, LocationType } from '@/features/locations/types/location.types';
import {
  MapPin,
  Plus,
  Edit,
  Trash2,
  Save,
  XCircle,
  Loader2,
  ChevronRight,
  ChevronDown,
  Globe,
  Flag,
  Building2,
  Home,
  School,
  Users,
  Map,
  Layers,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export const LocationManager = () => {
  const { isAdmin } = useAuth();
  const { toast } = useToast();

  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedType, setSelectedType] = useState<LocationType>('country');
  const [parentId, setParentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    short_name: '',
    type: 'lga' as LocationType,
    parent_id: ''
  });

  const [parentOptions, setParentOptions] = useState<Location[]>([]);

  // ============================================================
  // PERMISSION CHECK
  // ============================================================
  useEffect(() => {
    if (!isAdmin) {
      toast({
        title: 'Access Denied',
        description: 'Admin privileges required',
        variant: 'destructive'
      });
    }
  }, [isAdmin, toast]);

  // ============================================================
  // DATA LOADING
  // ============================================================
  useEffect(() => {
    if (isAdmin) {
      loadLocations();
    }
  }, [selectedType, parentId, isAdmin]);

  useEffect(() => {
    if (isAdmin && showForm) {
      loadParentOptions();
    }
  }, [formData.type, isAdmin, showForm]);

  const loadLocations = async () => {
    setLoading(true);
    try {
      const data = await locationService.getLocationsByType(selectedType, parentId || undefined);
      setLocations(data);
    } catch (error) {
      console.error('Error loading locations:', error);
      toast({
        title: 'Error',
        description: 'Failed to load locations',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const loadParentOptions = async () => {
    try {
      let parentType: LocationType | null = null;
      switch (formData.type) {
        case 'state': parentType = 'country'; break;
        case 'lga': parentType = 'state'; break;
        case 'school':
        case 'community': parentType = 'lga'; break;
        case 'street': parentType = 'community'; break;
      }

      if (parentType) {
        const data = await locationService.getLocationsByType(parentType);
        setParentOptions(data);
      } else {
        setParentOptions([]);
      }
    } catch (error) {
      console.error('Error loading parent options:', error);
    }
  };

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTypeChange = (type: LocationType) => {
    setFormData({ ...formData, type, parent_id: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      toast({
        title: 'Validation Error',
        description: 'Location name is required',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        // Update existing
        await locationService.updateLocation(editingId, {
          name: formData.name.toUpperCase(),
          short_name: formData.short_name?.toUpperCase()
        });
        toast({
          title: 'Success',
          description: 'Location updated successfully',
          variant: 'success'
        });
        setEditingId(null);
      } else {
        // Create new
        await locationService.createLocation({
          name: formData.name.toUpperCase(),
          short_name: formData.short_name?.toUpperCase() || undefined,
          type: formData.type,
          parent_id: formData.parent_id || undefined
        });
        toast({
          title: 'Success',
          description: 'Location created successfully',
          variant: 'success'
        });
      }

      setShowForm(false);
      setFormData({ name: '', short_name: '', type: 'lga', parent_id: '' });
      loadLocations();
    } catch (error) {
      console.error('Error saving location:', error);
      toast({
        title: 'Error',
        description: 'Failed to save location',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (location: Location) => {
    setFormData({
      name: location.name,
      short_name: location.short_name || '',
      type: location.type,
      parent_id: location.parent_id || ''
    });
    setEditingId(location.id!);
    setShowForm(true);
  };

  const handleDeactivate = async (locationId: string) => {
    if (!confirm('Are you sure you want to deactivate this location?')) return;

    try {
      await locationService.deactivateLocation(locationId);
      toast({
        title: 'Success',
        description: 'Location deactivated successfully',
        variant: 'success'
      });
      loadLocations();
    } catch (error) {
      console.error('Error deactivating location:', error);
      toast({
        title: 'Error',
        description: 'Failed to deactivate location',
        variant: 'destructive'
      });
    }
  };

  const handleGenerateFromData = async () => {
    if (!confirm('This will generate locations from existing hostel data. Continue?')) return;

    setLoading(true);
    try {
      await locationService.generateLocationsFromData();
      toast({
        title: 'Success',
        description: 'Locations generated from hostel data',
        variant: 'success'
      });
      loadLocations();
    } catch (error) {
      console.error('Error generating locations:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate locations',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSeedBase = async () => {
    if (!confirm('This will create Nigeria as base country. Continue?')) return;

    setLoading(true);
    try {
      await locationService.seedInitialLocations();
      toast({
        title: 'Success',
        description: 'Base country created',
        variant: 'success'
      });
      loadLocations();
    } catch (error) {
      console.error('Error seeding base:', error);
      toast({
        title: 'Error',
        description: 'Failed to seed base country',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // ICON SELECTOR
  // ============================================================
  const getLocationIcon = (type: LocationType) => {
    switch (type) {
      case 'country': return <Globe className="w-4 h-4" />;
      case 'state': return <Flag className="w-4 h-4" />;
      case 'lga': return <Map className="w-4 h-4" />;
      case 'school': return <School className="w-4 h-4" />;
      case 'community': return <Users className="w-4 h-4" />;
      case 'street': return <Home className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  // ============================================================
  // RENDER
  // ============================================================
  if (!isAdmin) {
    return (
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardContent className="p-12 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Access Denied</h3>
          <p className="text-gray-500">Admin privileges required</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <MapPin className="h-6 w-6 text-gold-500" />
            Location Hierarchy Manager
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage countries, states, LGAs, schools, communities, and streets
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleGenerateFromData}
            variant="outline"
            disabled={loading}
            className="border-slate-700 text-gray-400 hover:text-white"
            title="Generate locations from existing hostel data"
          >
            <Database className="h-4 w-4 mr-2" />
            Generate from Data
          </Button>
          <Button
            onClick={handleSeedBase}
            variant="outline"
            disabled={loading}
            className="border-slate-700 text-gray-400 hover:text-white"
            title="Create Nigeria as base country"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Seed Base
          </Button>
          <Button
            onClick={() => {
              setFormData({ name: '', short_name: '', type: 'lga', parent_id: '' });
              setEditingId(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
          >
            <Plus className="h-4 w-4 mr-2" />
            {showForm ? 'Cancel' : 'Add Location'}
          </Button>
        </div>
      </div>

      {/* Filter Controls */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label className="text-white text-sm mb-2 block">Location Type</Label>
              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value as LocationType);
                  setParentId(null);
                }}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
              >
                <option value="country">Countries</option>
                <option value="state">States</option>
                <option value="lga">LGAs</option>
                <option value="school">Schools</option>
                <option value="community">Communities</option>
                <option value="street">Streets</option>
              </select>
            </div>

            {selectedType !== 'country' && (
              <div className="flex-1">
                <Label className="text-white text-sm mb-2 block">Filter by Parent</Label>
                <select
                  value={parentId || ''}
                  onChange={(e) => setParentId(e.target.value || null)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                >
                  <option value="">All {selectedType}s</option>
                  {/* Parent options would be loaded here */}
                </select>
              </div>
            )}

            <div className="flex items-end">
              <Button
                onClick={loadLocations}
                variant="outline"
                className="border-slate-700 text-gray-400 hover:text-white"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Form */}
      {showForm && (
        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-gold-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {editingId ? <Edit className="h-5 w-5 text-gold-500" /> : <Plus className="h-5 w-5 text-gold-500" />}
              {editingId ? 'Edit Location' : 'Add New Location'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Location Type</Label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleTypeChange(e.target.value as LocationType)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                    disabled={!!editingId}
                  >
                    <option value="country">Country</option>
                    <option value="state">State</option>
                    <option value="lga">LGA</option>
                    <option value="school">School</option>
                    <option value="community">Community</option>
                    <option value="street">Street</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Parent Location</Label>
                  <select
                    value={formData.parent_id}
                    onChange={(e) => handleInputChange('parent_id', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                    disabled={!!editingId}
                  >
                    <option value="">No Parent (Root)</option>
                    {parentOptions.map(loc => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name} {loc.short_name ? `(${loc.short_name})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                    className="bg-slate-800 border-slate-700 text-white uppercase"
                    placeholder="Enter location name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Short Name (Optional)</Label>
                  <Input
                    value={formData.short_name}
                    onChange={(e) => handleInputChange('short_name', e.target.value.toUpperCase())}
                    className="bg-slate-800 border-slate-700 text-white uppercase"
                    placeholder="e.g., LAG, UNILAG"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ name: '', short_name: '', type: 'lga', parent_id: '' });
                  }}
                  className="border-slate-700 text-gray-400 hover:text-white"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  {editingId ? 'Update' : 'Create'} Location
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Locations List */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Layers className="h-5 w-5 text-gold-500" />
            {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}s
            <Badge className="ml-2 bg-gold-500/20 text-gold-400">
              {locations.length} total
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 text-gold-500 animate-spin" />
            </div>
          ) : locations.length > 0 ? (
            <div className="space-y-2">
              {locations.map(location => (
                <div
                  key={location.id}
                  className="flex items-center justify-between p-4 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-slate-800">
                      {getLocationIcon(location.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{location.name}</span>
                        {location.short_name && (
                          <Badge variant="outline" className="text-[10px] border-slate-700 text-gray-400">
                            {location.short_name}
                          </Badge>
                        )}
                        <Badge className={
                          location.is_active
                            ? 'bg-emerald-500/20 text-emerald-400 text-[10px]'
                            : 'bg-gray-500/20 text-gray-400 text-[10px]'
                        }>
                          {location.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      {location.path_names && location.path_names.length > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                          {location.path_names.map((name, idx) => (
                            <React.Fragment key={idx}>
                              {idx > 0 && <ChevronRight className="h-3 w-3" />}
                              <span>{name}</span>
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEdit(location)}
                      className="text-gray-400 hover:text-white"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    {location.is_active && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeactivate(location.id!)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MapPin className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">No locations found</p>
              <p className="text-xs text-gray-600 mt-2">
                Click "Seed Base" to create Nigeria, then "Generate from Data" to create locations from hostels
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};