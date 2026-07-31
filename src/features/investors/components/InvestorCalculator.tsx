import React, { useState, useEffect } from 'react';
import { investorService } from '../services/investorService';
import { InvestmentScenario, OperationalCosts, INVESTMENT_SCENARIOS } from '../types/investor.types';
import { X } from 'lucide-react';
import {
    Calculator,
    TrendingUp,
    DollarSign,
    Timer,
    Zap,
    Info,
    BatteryCharging,
    Activity,
    Users as UsersIcon,
    Wifi,
    Shield,
    Building,
    Target,
    Percent,
    Settings,
    Eye,
    Cpu,
    AlertTriangle,
    Mail,
    Calendar,
    Clock,
    Globe,
    Layers,
    Network,
    ChevronRight,
    AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface InvestorCalculatorProps {
    onClose?: () => void;
}

export const InvestorCalculator = ({ onClose }: InvestorCalculatorProps) => {
    const { toast } = useToast();

    // ============================================================
    // STATE
    // ============================================================
    const [userCount, setUserCount] = useState(100);
    const [subPrice, setSubPrice] = useState(15000);
    const [hardwareCost, setHardwareCost] = useState(2800000);
    const [investmentAmount, setInvestmentAmount] = useState(5000000);
    const [model, setModel] = useState<'CLUSTER' | 'CAMPUS' | 'REGIONAL'>('CLUSTER');
    const [investmentType, setInvestmentType] = useState<'DIRECT' | 'SYNDICATE' | 'EQUITY'>('SYNDICATE');
    const [compactMode, setCompactMode] = useState(false);

    // Operational Costs
    const [operationalBuffer, setOperationalBuffer] = useState(30);
    const [costs, setCosts] = useState<OperationalCosts>({
        bandwidth: 15,
        security: 8,
        monitoring: 5,
        maintenance: 7,
        solar: 4,
        admin: 6
    });

    const [results, setResults] = useState({
        monthlyRevenue: 0,
        theoreticalProfit: 0,
        operationalCosts: 0,
        adjustedMonthlyProfit: 0,
        annualROI: 0,
        adjustedAnnualROI: 0,
        paybackMonths: 0,
        adjustedPaybackMonths: 0,
        netProfitMargin: 0,
        cashFlowPerMonth: 0,
        investmentMultiple: 0
    });

    // ============================================================
    // EFFECTS
    // ============================================================
    useEffect(() => {
        const newResults = investorService.calculateReturns(
            userCount,
            subPrice,
            hardwareCost,
            operationalBuffer,
            costs
        );
        setResults(newResults);
    }, [userCount, subPrice, hardwareCost, operationalBuffer, costs]);

    // ============================================================
    // HANDLERS
    // ============================================================
    const applyScenario = (scenario: InvestmentScenario) => {
        setUserCount(scenario.userCount);
        setSubPrice(scenario.subPrice);
        setHardwareCost(scenario.hardwareCost);
        setOperationalBuffer(scenario.operationalBuffer);
        setModel('CLUSTER');

        toast({
            title: 'Scenario Applied',
            description: `${scenario.name} loaded successfully`,
            variant: 'success'
        });
    };

    const handleCostChange = (key: keyof OperationalCosts, value: number) => {
        setCosts(prev => ({ ...prev, [key]: value }));
    };

    const handleExportData = () => {
        const data = {
            scenario: {
                userCount,
                subPrice,
                hardwareCost,
                operationalBuffer,
                investmentType,
                model
            },
            operationalCosts: costs,
            results
        };

        investorService.exportScenario(data);

        toast({
            title: 'Export Complete',
            description: 'Scenario data downloaded as JSON',
            variant: 'success'
        });
    };

    const handleScheduleConsultation = () => {
        const emailLink = investorService.generateConsultationEmail(results, {
            userCount,
            subPrice,
            hardwareCost
        });

        window.open(emailLink, '_blank');

        toast({
            title: 'Email Client Opened',
            description: 'Consultation request prepared in new tab',
            variant: 'success'
        });
    };

    // ============================================================
    // FORMATTING HELPERS
    // ============================================================
    const formatCurrency = investorService.formatCurrency;
    const formatNumber = investorService.formatNumber;

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div className="w-full bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-900/10 to-blue-950/10 p-4 md:p-6 border-b border-slate-800">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                        <CardTitle className="text-white font-bold text-xl md:text-2xl flex items-center gap-2 tracking-tight">
                            <Calculator className="w-5 h-5 text-gold-500" />
                            Investment Scenario Builder
                        </CardTitle>
                        <p className="text-sm text-gray-400">
                            Model different investment structures
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setCompactMode(!compactMode)}
                            className="text-xs border-slate-700 text-gray-300 hover:text-white"
                        >
                            {compactMode ? 'Normal View' : 'Compact View'}
                        </Button>
                        <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border border-gold-500/30 font-medium px-3 py-1.5 text-xs">
                            v3.0
                        </Badge>
                        <Button
                            size="sm"
                            variant="ghost"
                            className="text-xs text-gray-400 hover:text-white"
                            onClick={handleExportData}
                        >
                            Export Data
                        </Button>
                        {onClose && (
                            <Button
                                size="sm"
                                variant="ghost"
                                onClick={onClose}
                                className="md:hidden text-gray-400 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-4 md:p-6">
                {/* DISCLAIMER */}
                <div className="mb-6 p-3 md:p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-sm text-amber-400 font-medium">Important Disclaimer</p>
                            <p className="text-xs text-amber-500/80 mt-1">
                                All projections shown are estimates for illustrative purposes only.
                                Actual returns may vary significantly based on deployment timelines,
                                subscriber acquisition, operational factors, and market conditions.
                            </p>
                        </div>
                    </div>
                </div>

                {compactMode ? (
                    /* ===== COMPACT MODE - SIMPLIFIED VIEW ===== */
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="bg-slate-800/30 p-4 rounded-lg">
                                    <Label className="text-xs text-gray-400">Active Users</Label>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xl font-bold text-white">{userCount}</span>
                                        <Slider
                                            value={[userCount]}
                                            min={20}
                                            max={1000}
                                            step={10}
                                            onValueChange={(v) => setUserCount(v[0])}
                                            className="w-1/2"
                                        />
                                    </div>
                                </div>
                                <div className="bg-slate-800/30 p-4 rounded-lg">
                                    <Label className="text-xs text-gray-400">Monthly Subscription</Label>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xl font-bold text-white">{formatCurrency(subPrice)}</span>
                                        <Slider
                                            value={[subPrice]}
                                            min={5000}
                                            max={20000}
                                            step={500}
                                            onValueChange={(v) => setSubPrice(v[0])}
                                            className="w-1/2"
                                        />
                                    </div>
                                </div>
                                <div className="bg-slate-800/30 p-4 rounded-lg">
                                    <Label className="text-xs text-gray-400">Hardware Investment</Label>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xl font-bold text-white">{formatCurrency(hardwareCost)}</span>
                                        <Slider
                                            value={[hardwareCost]}
                                            min={1000000}
                                            max={20000000}
                                            step={500000}
                                            onValueChange={(v) => setHardwareCost(v[0])}
                                            className="w-1/2"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-gold-500/10 to-transparent p-4 rounded-lg border border-gold-500/30">
                                <h4 className="font-bold text-white mb-3">Quick Returns</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">Monthly Cash Flow:</span>
                                        <span className="text-sm font-bold text-gold-500">{formatCurrency(results.adjustedMonthlyProfit)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">Annual ROI:</span>
                                        <span className="text-sm font-bold text-gold-500">{results.adjustedAnnualROI.toFixed(1)}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-gray-400">Payback:</span>
                                        <span className="text-sm font-bold text-white">{results.adjustedPaybackMonths.toFixed(1)} months</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 pt-4">
                            <Button
                                onClick={handleScheduleConsultation}
                                className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                <Calendar className="w-4 h-4 mr-2" />
                                Consult
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setCompactMode(false)}
                                className="border-slate-700 text-gray-300"
                            >
                                Advanced
                            </Button>
                        </div>
                    </div>
                ) : (
                    /* ===== FULL MODE - COMPLETE VIEW ===== */
                    <Tabs defaultValue="scenarios" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-slate-700 h-10 mb-6">
                            <TabsTrigger
                                value="scenarios"
                                className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm"
                            >
                                Quick Scenarios
                            </TabsTrigger>
                            <TabsTrigger
                                value="custom"
                                className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm"
                            >
                                Custom Build
                            </TabsTrigger>
                            <TabsTrigger
                                value="comparison"
                                className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm"
                            >
                                ROI Comparison
                            </TabsTrigger>
                        </TabsList>

                        {/* QUICK SCENARIOS TAB */}
                        <TabsContent value="scenarios" className="space-y-6 animate-in fade-in duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {INVESTMENT_SCENARIOS.map((scenario) => {
                                    const monthlyCashFlow = investorService.calculateReturns(
                                        scenario.userCount,
                                        scenario.subPrice,
                                        scenario.hardwareCost,
                                        scenario.operationalBuffer,
                                        costs
                                    ).adjustedMonthlyProfit;

                                    const isRecommended = scenario.id === 'single-cluster';

                                    return (
                                        <Card
                                            key={scenario.id}
                                            className={`
                                                bg-slate-800/30 border transition-all cursor-pointer group relative
                                                ${isRecommended ? 'border-gold-500/50 ring-1 ring-gold-500/20' : 'border-slate-700 hover:border-slate-600'}
                                            `}
                                            onClick={() => applyScenario(scenario)}
                                        >
                                            <CardContent className="p-4">
                                                {isRecommended && (
                                                    <Badge className="absolute -top-2 -right-2 bg-gold-500 text-slate-900 text-xs font-bold">
                                                        Recommended
                                                    </Badge>
                                                )}
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className={`p-2 bg-slate-800/50 rounded-lg ${scenario.color}`}>
                                                        {scenario.icon === 'Building' && <Building className="w-5 h-5" />}
                                                        {scenario.icon === 'Network' && <Network className="w-5 h-5" />}
                                                        {scenario.icon === 'Globe' && <Globe className="w-5 h-5" />}
                                                    </div>
                                                    <Badge className="bg-blue-900/30 text-blue-400 text-xs">
                                                        {scenario.expectedROI}% ROI*
                                                    </Badge>
                                                </div>
                                                <h4 className="font-bold text-white mb-1">{scenario.name}</h4>
                                                <p className="text-xs text-gray-400 mb-3">{scenario.description}</p>
                                                <div className="space-y-2 text-xs">
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-500">Investment:</span>
                                                        <span className="text-white font-medium">{formatCurrency(scenario.hardwareCost)}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-500">Monthly Cash Flow:</span>
                                                        <span className="text-green-400 font-medium">{formatCurrency(monthlyCashFlow)}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-500">Payback:</span>
                                                        <span className="text-amber-400 font-medium">{scenario.paybackMonths} months*</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-500">Based on:</span>
                                                        <span className="text-blue-400 font-medium">{scenario.userCount} students</span>
                                                    </div>
                                                </div>
                                                <div className="mt-4 pt-3 border-t border-slate-700">
                                                    <p className="text-[8px] text-gray-600 italic">
                                                        *Projected estimates. Actual results may vary.
                                                    </p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>

                            <div className="bg-gradient-to-r from-amber-500/5 to-transparent border border-amber-500/20 rounded-xl p-4">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-sm font-bold text-amber-400 mb-1">Scenario Assumptions</h4>
                                        <p className="text-xs text-gray-400">
                                            These scenarios assume 95% subscriber retention, stable operational costs,
                                            and no major market disruptions. Your actual experience may differ.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Investment Summary */}
                            <InvestmentSummary
                                results={results}
                                costs={costs}
                                hardwareCost={hardwareCost}
                                formatCurrency={formatCurrency}
                            />
                        </TabsContent>

                        {/* CUSTOM BUILD TAB */}
                        <TabsContent value="custom" className="space-y-6 animate-in fade-in duration-300">
                            {/* Investment Type */}
                            <div className="space-y-3">
                                <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <Target className="w-4 h-4 text-gold-500" />
                                    Investment Type
                                </Label>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {[
                                        {
                                            id: 'DIRECT' as const,
                                            label: 'Direct Cluster',
                                            desc: 'Own a specific cluster',
                                            icon: Building,
                                            color: 'border-blue-500'
                                        },
                                        {
                                            id: 'SYNDICATE' as const,
                                            label: 'Join Syndicate',
                                            desc: 'Pool with other investors',
                                            icon: Network,
                                            color: 'border-purple-500'
                                        },
                                        {
                                            id: 'EQUITY' as const,
                                            label: 'Platform Equity',
                                            desc: 'Invest in Edgelinks equity',
                                            icon: Layers,
                                            color: 'border-gold-500'
                                        }
                                    ].map((type) => {
                                        const Icon = type.icon;
                                        return (
                                            <Card
                                                key={type.id}
                                                className={`
                                                    bg-slate-800/30 border cursor-pointer transition-all
                                                    ${investmentType === type.id ?
                                                        `${type.color} ring-1 ring-${type.color.split('-')[1]}-500/20` :
                                                        'border-slate-700 hover:border-slate-600'
                                                    }
                                                `}
                                                onClick={() => setInvestmentType(type.id)}
                                            >
                                                <CardContent className="p-3">
                                                    <div className="text-center">
                                                        <Icon className={`w-4 h-4 mx-auto mb-2 ${investmentType === type.id ?
                                                            `text-${type.color.split('-')[1]}-500` :
                                                            'text-gray-500'
                                                            }`} />
                                                        <div className={`text-xs font-bold ${investmentType === type.id ?
                                                            `text-${type.color.split('-')[1]}-500` :
                                                            'text-gray-400'
                                                            }`}>
                                                            {type.label}
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1">{type.desc}</div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left Column - Core Inputs */}
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <UsersIcon className="w-4 h-4 text-sky-400" />
                                            Active Users
                                        </Label>
                                        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                                            <div className="flex justify-between items-center mb-3">
                                                <span className="text-lg font-bold text-white">{userCount}</span>
                                                <span className="text-xs text-gray-400">students</span>
                                            </div>
                                            <Slider
                                                value={[userCount]}
                                                min={20}
                                                max={1000}
                                                step={10}
                                                onValueChange={(v) => setUserCount(v[0])}
                                            />
                                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                                                <span>Min: 20</span>
                                                <span>Max: 1000</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <DollarSign className="w-4 h-4 text-gold-500" />
                                            Monthly Subscription
                                        </Label>
                                        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                                            <div className="flex justify-between items-center mb-3">
                                                <span className="text-base font-bold text-white">{formatCurrency(subPrice)}</span>
                                                <span className="text-xs text-gray-400">per month</span>
                                            </div>
                                            <Slider
                                                value={[subPrice]}
                                                min={5000}
                                                max={20000}
                                                step={500}
                                                onValueChange={(v) => setSubPrice(v[0])}
                                            />
                                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                                                <span>₦5K</span>
                                                <span>₦20K</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <BatteryCharging className="w-4 h-4 text-gold-500" />
                                            Hardware Investment
                                        </Label>
                                        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                                            <div className="flex justify-between items-center mb-3">
                                                <span className="text-base font-bold text-white">{formatCurrency(hardwareCost)}</span>
                                                <Badge className="bg-slate-700 text-xs">CAPEX</Badge>
                                            </div>
                                            <Slider
                                                value={[hardwareCost]}
                                                min={1000000}
                                                max={20000000}
                                                step={500000}
                                                onValueChange={(v) => setHardwareCost(v[0])}
                                            />
                                            <p className="text-xs text-gray-500 mt-2">
                                                Includes internet kit, solar power, installation
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column - Cost Controls */}
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                                Operational Buffer
                                            </Label>
                                            <span className="text-xs font-bold text-amber-400">{operationalBuffer}%</span>
                                        </div>
                                        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                                            <Slider
                                                value={[operationalBuffer]}
                                                min={15}
                                                max={40}
                                                step={1}
                                                onValueChange={(v) => setOperationalBuffer(v[0])}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <Settings className="w-4 h-4 text-gold-500" />
                                            Monthly Operating Costs (% of revenue)
                                        </Label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {[
                                                { label: "Bandwidth", key: 'bandwidth' as const, value: costs.bandwidth, icon: Wifi, color: "text-blue-400" },
                                                { label: "Security", key: 'security' as const, value: costs.security, icon: Shield, color: "text-amber-400" },
                                                { label: "Monitoring", key: 'monitoring' as const, value: costs.monitoring, icon: Eye, color: "text-purple-400" },
                                                { label: "Maintenance", key: 'maintenance' as const, value: costs.maintenance, icon: Cpu, color: "text-green-400" },
                                                { label: "Solar Ops", key: 'solar' as const, value: costs.solar, icon: BatteryCharging, color: "text-yellow-400" },
                                                { label: "Admin", key: 'admin' as const, value: costs.admin, icon: Building, color: "text-gray-400" },
                                            ].map((item) => (
                                                <div key={item.key} className="space-y-1">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs text-gray-400">{item.label}</span>
                                                        <item.icon className={`w-3 h-3 ${item.color}`} />
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Slider
                                                            value={[item.value]}
                                                            min={2}
                                                            max={20}
                                                            step={0.5}
                                                            onValueChange={(v) => handleCostChange(item.key, v[0])}
                                                            className="flex-1"
                                                        />
                                                        <span className="text-xs font-medium text-gray-300 w-8 text-right">
                                                            {item.value}%
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">
                                            Total: {(costs.bandwidth + costs.security + costs.monitoring + costs.maintenance + costs.solar + costs.admin)}% of revenue
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Investment Summary */}
                            <InvestmentSummary
                                results={results}
                                costs={costs}
                                hardwareCost={hardwareCost}
                                formatCurrency={formatCurrency}
                            />
                        </TabsContent>

                        {/* ROI COMPARISON TAB */}
                        <TabsContent value="comparison" className="space-y-6 animate-in fade-in duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Card className="bg-gradient-to-br from-blue-900/20 to-transparent border border-blue-800/30">
                                    <CardContent className="p-4">
                                        <div className="flex items-center gap-2 mb-4">
                                            <TrendingUp className="w-5 h-5 text-blue-400" />
                                            <h4 className="font-bold text-white">Theoretical Returns</h4>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Monthly Revenue:</span>
                                                <span className="text-base font-bold text-white">{formatCurrency(results.monthlyRevenue)}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Monthly Cash Flow:</span>
                                                <span className="text-base font-bold text-white">{formatCurrency(results.theoreticalProfit)}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Annual ROI:</span>
                                                <span className="text-lg font-bold text-blue-400">{results.annualROI.toFixed(1)}%*</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Payback Period:</span>
                                                <span className="text-sm font-medium text-gray-300">{results.paybackMonths.toFixed(1)} months*</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="bg-gradient-to-br from-gold-500/10 to-transparent border border-gold-500/30">
                                    <CardContent className="p-4">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Zap className="w-5 h-5 text-gold-500" />
                                            <h4 className="font-bold text-white">Realistic Returns</h4>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Monthly Revenue:</span>
                                                <span className="text-base font-bold text-white">{formatCurrency(results.monthlyRevenue)}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Monthly Cash Flow:</span>
                                                <span className="text-base font-bold text-white">{formatCurrency(results.adjustedMonthlyProfit)}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Annual ROI:</span>
                                                <span className="text-lg font-bold text-gold-500">{results.adjustedAnnualROI.toFixed(1)}%*</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">Payback Period:</span>
                                                <span className="text-sm font-medium text-gray-300">{results.adjustedPaybackMonths.toFixed(1)} months*</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="bg-gradient-to-r from-amber-500/5 to-transparent border border-amber-500/20 rounded-xl p-4">
                                <div className="flex items-start gap-3">
                                    <Info className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-sm font-bold text-amber-400 mb-2">Why the Difference?</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-400">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                                    <span>Theoretical assumes perfect operations</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                                    <span>100% subscription retention</span>
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                                                    <span>Realistic includes {operationalBuffer}% operational buffer</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                                                    <span>95% subscription retention</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Investment Summary */}
                            <InvestmentSummary
                                results={results}
                                costs={costs}
                                hardwareCost={hardwareCost}
                                formatCurrency={formatCurrency}
                            />
                        </TabsContent>
                    </Tabs>
                )}

                {/* Action Buttons - Hidden in compact mode since they're in the compact view */}
                {!compactMode && (
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Button
                            onClick={handleScheduleConsultation}
                            className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-12"
                        >
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Consultation
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleExportData}
                            className="flex-1 border-slate-700 text-gray-300 hover:text-white h-12"
                        >
                            <ChevronRight className="w-4 h-4 mr-2" />
                            Export Scenario Data
                        </Button>
                    </div>
                )}
            </CardContent>
        </div>
    );
};

// ============================================================
// INVESTMENT SUMMARY COMPONENT - Reused across all tabs
// ============================================================
const InvestmentSummary = ({ results, costs, hardwareCost, formatCurrency }: {
    results: any;
    costs: OperationalCosts;
    hardwareCost: number;
    formatCurrency: (value: number) => string;
}) => {
    const operatingMargin = ((results.monthlyRevenue - (results.monthlyRevenue * (costs.bandwidth + costs.security + costs.monitoring + costs.maintenance + costs.solar + costs.admin) / 100)) / results.monthlyRevenue) * 100;

    return (
        <div className="mt-8 pt-6 border-t border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {/* Investment Summary Card */}
                <div className="bg-gradient-to-r from-blue-900/20 to-transparent border border-blue-800/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <DollarSign className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-bold text-gray-300">Investment Summary</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Hardware CAPEX:</span>
                            <span className="text-sm font-medium text-white">{formatCurrency(hardwareCost)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Monthly Revenue:</span>
                            <span className="text-sm font-medium text-white">{formatCurrency(results.monthlyRevenue)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Monthly Cash Flow:</span>
                            <span className="text-sm font-medium text-gold-500">{formatCurrency(results.adjustedMonthlyProfit)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Operating Costs:</span>
                            <span className="text-sm font-medium text-gray-400">{formatCurrency(results.monthlyRevenue - results.adjustedMonthlyProfit)}</span>
                        </div>
                    </div>
                </div>

                {/* Return Metrics Card */}
                <div className="bg-gradient-to-r from-gold-500/10 to-transparent border border-gold-500/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <Percent className="w-4 h-4 text-gold-500" />
                        <span className="text-sm font-bold text-gray-300">Return Metrics</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Net Profit Margin:</span>
                            <span className="text-sm font-medium text-white">{results.netProfitMargin.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Annual ROI*:</span>
                            <span className="text-sm font-medium text-gold-500">{results.adjustedAnnualROI.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Payback Period*:</span>
                            <span className="text-sm font-medium text-white">{results.adjustedPaybackMonths.toFixed(1)} months</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Operating Margin:</span>
                            <span className="text-sm font-medium text-green-400">{operatingMargin.toFixed(1)}%</span>
                        </div>
                    </div>
                </div>

                {/* Timeline Projection Card */}
                <div className="bg-gradient-to-r from-slate-800/30 to-transparent border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <Timer className="w-4 h-4 text-sky-400" />
                        <span className="text-sm font-bold text-gray-300">Timeline Projection</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Payback Period*:</span>
                            <span className="text-sm font-medium text-white">{results.adjustedPaybackMonths.toFixed(1)} months</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">5-Year Total Return*:</span>
                            <span className="text-sm font-medium text-green-400">{formatCurrency(results.adjustedMonthlyProfit * 12 * 5)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Investment Multiple*:</span>
                            <span className="text-sm font-medium text-white">{results.investmentMultiple.toFixed(1)}x</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">IRR Estimate*:</span>
                            <span className="text-sm font-medium text-purple-400">{((Math.pow(1 + results.adjustedAnnualROI / 100, 1 / 12) - 1) * 12 * 100).toFixed(1)}%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* FINAL DISCLAIMER */}
            <div className="mt-6 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                <p className="text-[10px] text-gray-600 text-center">
                    * All figures are projections based on assumptions and historical data.
                    Actual investment performance may differ materially. This is not financial advice.
                    Always conduct your own due diligence before investing.
                </p>
            </div>
        </div>
    );
};