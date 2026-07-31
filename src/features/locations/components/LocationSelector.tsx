import React, { useState, useEffect } from 'react';
import { locationService } from '../services/locationService';
import { Location, LocationType } from '../types/location.types';
import { Loader2, MapPin, ChevronDown } from 'lucide-react';

interface LocationSelectorProps {
    onChange: (locationId: string, locationPath: string[]) => void;
    initialLocationId?: string;
    required?: boolean;
    label?: string;
    className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
    onChange,
    initialLocationId,
    required = false,
    label = 'Location',
    className = ''
}) => {
    const [countries, setCountries] = useState<Location[]>([]);
    const [states, setStates] = useState<Location[]>([]);
    const [lgas, setLgas] = useState<Location[]>([]);
    const [schools, setSchools] = useState<Location[]>([]);
    const [communities, setCommunities] = useState<Location[]>([]);
    const [streets, setStreets] = useState<Location[]>([]);

    const [selectedCountry, setSelectedCountry] = useState<string>('');
    const [selectedState, setSelectedState] = useState<string>('');
    const [selectedLga, setSelectedLga] = useState<string>('');
    const [selectedSchool, setSelectedSchool] = useState<string>('');
    const [selectedCommunity, setSelectedCommunity] = useState<string>('');
    const [selectedStreet, setSelectedStreet] = useState<string>('');

    const [loading, setLoading] = useState(false);

    // Load countries on mount
    useEffect(() => {
        loadCountries();
    }, []);

    // Load initial location if provided
    useEffect(() => {
        if (initialLocationId) {
            loadInitialLocation();
        }
    }, [initialLocationId]);

    const loadCountries = async () => {
        try {
            const data = await locationService.getLocationsByType('country');
            setCountries(data);
        } catch (error) {
            console.error('Error loading countries:', error);
        }
    };

    const loadInitialLocation = async () => {
        if (!initialLocationId) return;
        try {
            const location = await locationService.getLocationById(initialLocationId);
            if (!location) return;

            const path = location.path || [];

            // Load parent chain
            if (path.length >= 1) {
                const country = await locationService.getLocationById(path[0]);
                if (country) {
                    setSelectedCountry(country.id!);
                    await loadStates(country.id!);
                }
            }
            if (path.length >= 2) {
                const state = await locationService.getLocationById(path[1]);
                if (state) {
                    setSelectedState(state.id!);
                    await loadLgas(state.id!);
                }
            }
            if (path.length >= 3) {
                const lga = await locationService.getLocationById(path[2]);
                if (lga) {
                    setSelectedLga(lga.id!);
                    await loadSchools(lga.id!);
                    await loadCommunities(lga.id!);
                }
            }
            if (path.length >= 4) {
                if (location.type === 'school') {
                    setSelectedSchool(location.id!);
                }
                if (location.type === 'community') {
                    setSelectedCommunity(location.id!);
                    await loadStreets(location.id!);
                }
            }
            if (path.length >= 5 && location.type === 'street') {
                setSelectedStreet(location.id!);
            }
        } catch (error) {
            console.error('Error loading initial location:', error);
        }
    };

    const loadStates = async (countryId: string) => {
        setLoading(true);
        try {
            const data = await locationService.getLocationsByType('state', countryId);
            setStates(data);
        } catch (error) {
            console.error('Error loading states:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadLgas = async (stateId: string) => {
        setLoading(true);
        try {
            const data = await locationService.getLocationsByType('lga', stateId);
            setLgas(data);
        } catch (error) {
            console.error('Error loading LGAs:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadSchools = async (lgaId: string) => {
        try {
            const data = await locationService.getLocationsByType('school', lgaId);
            setSchools(data);
        } catch (error) {
            console.error('Error loading schools:', error);
        }
    };

    const loadCommunities = async (lgaId: string) => {
        try {
            const data = await locationService.getLocationsByType('community', lgaId);
            setCommunities(data);
        } catch (error) {
            console.error('Error loading communities:', error);
        }
    };

    const loadStreets = async (communityId: string) => {
        try {
            const data = await locationService.getLocationsByType('street', communityId);
            setStreets(data);
        } catch (error) {
            console.error('Error loading streets:', error);
        }
    };

    const handleCountryChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const countryId = e.target.value;
        setSelectedCountry(countryId);
        setSelectedState('');
        setSelectedLga('');
        setSelectedSchool('');
        setSelectedCommunity('');
        setSelectedStreet('');
        setStates([]);
        setLgas([]);
        setSchools([]);
        setCommunities([]);
        setStreets([]);

        if (countryId) {
            await loadStates(countryId);
        }
    };

    const handleStateChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const stateId = e.target.value;
        setSelectedState(stateId);
        setSelectedLga('');
        setSelectedSchool('');
        setSelectedCommunity('');
        setSelectedStreet('');
        setLgas([]);
        setSchools([]);
        setCommunities([]);
        setStreets([]);

        if (stateId) {
            await loadLgas(stateId);
        }
    };

    const handleLgaChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const lgaId = e.target.value;
        setSelectedLga(lgaId);
        setSelectedSchool('');
        setSelectedCommunity('');
        setSelectedStreet('');
        setSchools([]);
        setCommunities([]);
        setStreets([]);

        if (lgaId) {
            await Promise.all([
                loadSchools(lgaId),
                loadCommunities(lgaId)
            ]);
        }
    };

    const handleSchoolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const schoolId = e.target.value;
        setSelectedSchool(schoolId);
        setSelectedCommunity('');
        setSelectedStreet('');
        setStreets([]);

        if (schoolId) {
            onChange(schoolId, ['country', 'state', 'lga', 'school']);
        }
    };

    const handleCommunityChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const communityId = e.target.value;
        setSelectedCommunity(communityId);
        setSelectedStreet('');
        setStreets([]);

        if (communityId) {
            await loadStreets(communityId);
            onChange(communityId, ['country', 'state', 'lga', 'community']);
        }
    };

    const handleStreetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const streetId = e.target.value;
        setSelectedStreet(streetId);

        if (streetId) {
            onChange(streetId, ['country', 'state', 'lga', 'community', 'street']);
        }
    };

    return (
        <div className={`space-y-4 ${className}`}>
            <label className="block text-sm font-medium text-white">
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gold-500" />
                    {label} {required && <span className="text-red-400">*</span>}
                </div>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Country */}
                <div className="relative">
                    <select
                        value={selectedCountry}
                        onChange={handleCountryChange}
                        className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        required={required}
                    >
                        <option value="" className="bg-slate-900">Select Country</option>
                        {countries.map(country => (
                            <option key={country.id} value={country.id} className="bg-slate-900">
                                {country.name}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                </div>

                {/* State */}
                {selectedCountry && (
                    <div className="relative">
                        <select
                            value={selectedState}
                            onChange={handleStateChange}
                            className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            required={required}
                        >
                            <option value="" className="bg-slate-900">Select State</option>
                            {states.map(state => (
                                <option key={state.id} value={state.id} className="bg-slate-900">
                                    {state.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>
                )}

                {/* LGA */}
                {selectedState && (
                    <div className="relative">
                        <select
                            value={selectedLga}
                            onChange={handleLgaChange}
                            className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            required={required}
                        >
                            <option value="" className="bg-slate-900">Select LGA</option>
                            {lgas.map(lga => (
                                <option key={lga.id} value={lga.id} className="bg-slate-900">
                                    {lga.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>
                )}

                {/* School & Community (split) */}
                {selectedLga && (
                    <>
                        <div className="relative">
                            <select
                                value={selectedSchool}
                                onChange={handleSchoolChange}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            >
                                <option value="" className="bg-slate-900">Select School (Optional)</option>
                                {schools.map(school => (
                                    <option key={school.id} value={school.id} className="bg-slate-900">
                                        {school.name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        </div>

                        <div className="relative">
                            <select
                                value={selectedCommunity}
                                onChange={handleCommunityChange}
                                className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            >
                                <option value="" className="bg-slate-900">Select Community (Optional)</option>
                                {communities.map(community => (
                                    <option key={community.id} value={community.id} className="bg-slate-900">
                                        {community.name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        </div>
                    </>
                )}

                {/* Street */}
                {selectedCommunity && (
                    <div className="relative md:col-span-2">
                        <select
                            value={selectedStreet}
                            onChange={handleStreetChange}
                            className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        >
                            <option value="" className="bg-slate-900">Select Street (Optional)</option>
                            {streets.map(street => (
                                <option key={street.id} value={street.id} className="bg-slate-900">
                                    {street.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>
                )}
            </div>

            {loading && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading locations...
                </div>
            )}

            {/* Selected Path Display */}
            {(selectedLga || selectedSchool || selectedCommunity) && (
                <div className="mt-2 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                    <p className="text-xs text-gray-400 mb-1">Selected Location Path:</p>
                    <div className="flex items-center flex-wrap gap-2 text-xs">
                        {selectedCountry && <span className="text-gold-500">Nigeria</span>}
                        {selectedState && <span className="text-gray-400">→</span>}
                        {selectedState && <span className="text-white">{states.find(s => s.id === selectedState)?.name}</span>}
                        {selectedLga && <span className="text-gray-400">→</span>}
                        {selectedLga && <span className="text-white">{lgas.find(l => l.id === selectedLga)?.name}</span>}
                        {selectedSchool && <span className="text-gray-400">→</span>}
                        {selectedSchool && <span className="text-blue-400">{schools.find(s => s.id === selectedSchool)?.name}</span>}
                        {selectedCommunity && <span className="text-gray-400">→</span>}
                        {selectedCommunity && <span className="text-purple-400">{communities.find(c => c.id === selectedCommunity)?.name}</span>}
                        {selectedStreet && <span className="text-gray-400">→</span>}
                        {selectedStreet && <span className="text-emerald-400">{streets.find(s => s.id === selectedStreet)?.name}</span>}
                    </div>
                </div>
            )}
        </div>
    );
};