// src/features/edgelinks/components/VoucherStatusBadge.tsx
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';

interface VoucherStatusBadgeProps {
    status: 'active' | 'used' | 'expired' | 'pending';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export const VoucherStatusBadge: React.FC<VoucherStatusBadgeProps> = ({
    status,
    size = 'md',
    className = ''
}) => {
    const getStatusConfig = () => {
        switch (status) {
            case 'active':
                return {
                    icon: CheckCircle,
                    label: 'Active',
                    className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                };
            case 'used':
                return {
                    icon: CheckCircle,
                    label: 'Used',
                    className: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                };
            case 'expired':
                return {
                    icon: XCircle,
                    label: 'Expired',
                    className: 'bg-red-500/20 text-red-400 border-red-500/30'
                };
            case 'pending':
                return {
                    icon: Clock,
                    label: 'Pending',
                    className: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                };
            default:
                return {
                    icon: AlertCircle,
                    label: 'Unknown',
                    className: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                };
        }
    };

    const config = getStatusConfig();
    const Icon = config.icon;

    const sizeClasses = {
        sm: 'text-[8px] px-1.5 py-0.5',
        md: 'text-[10px] px-2 py-1',
        lg: 'text-xs px-3 py-1.5'
    };

    return (
        <Badge className={`${config.className} ${sizeClasses[size]} ${className} flex items-center gap-1 uppercase font-bold`}>
            <Icon className={`${size === 'sm' ? 'h-2 w-2' : size === 'md' ? 'h-3 w-3' : 'h-4 w-4'}`} />
            {config.label}
        </Badge>
    );
};

export default VoucherStatusBadge;