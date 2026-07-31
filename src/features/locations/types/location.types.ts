export type LocationType = 'country' | 'state' | 'lga' | 'school' | 'community' | 'street';

export interface Location {
    id?: string;
    name: string;
    short_name?: string;
    type: LocationType;
    parent_id?: string;
    parent_type?: LocationType;
    path: string[];        // Array of IDs from root to this node
    path_names: string[];  // Array of names from root to this node
    is_active: boolean;
    created_at: any;
    updated_at: any;
}

export interface LocationPath {
    id: string;
    name: string;
    type: LocationType;
    path: string[];
    path_names: string[];
}