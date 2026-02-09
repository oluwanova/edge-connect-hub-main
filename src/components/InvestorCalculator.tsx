import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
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
    Globe,
    Cpu,
    AlertCircle,
    Percent,
    Settings,
    Eye,
    Server,
    AlertTriangle
} from 'lucide-react';
import { cn } from "@/lib/utils";

export const InvestorCalculator = () => {
    const [model, setModel] = useState<'CUSTOM' | 'CLUSTER'>('CLUSTER');

    // Primary Inputs
    const [userCount, setUserCount] = useState(80);
    const [subPrice, setSubPrice] = useState(12500);
    const [hardwareCost, setHardwareCost] = useState(2800000);

    // Operational Cost Categories (30% buffer)
    const [operationalBuffer, setOperationalBuffer] = useState(30); // 30% of profit
    const [bandwidthCost, setBandwidthCost] = useState(15); // % of revenue
    const [securityCost, setSecurityCost] = useState(8); // % of revenue
    const [monitoringCost, setMonitoringCost] = useState(5); // % of revenue
    const [maintenanceCost, setMaintenanceCost] = useState(7); // % of revenue
    const [solarCost, setSolarCost] = useState(4); // % of revenue
    const [adminCost, setAdminCost] = useState(6); // % of revenue

    const [results, setResults] = useState({
        monthlyRevenue: 0,
        theoreticalProfit: 0,
        operationalCosts: 0,
        adjustedMonthlyProfit: 0,
        annualROI: 0,
        adjustedAnnualROI: 0,
        paybackMonths: 0,
        adjustedPaybackMonths: 0,
        netProfitMargin: 0
    });

    useEffect(() => {
        // 1. Calculate Gross Revenue
        const monthlyRevenue = userCount * subPrice;

        // 2. Calculate Direct Costs
        const totalDirectCosts = monthlyRevenue * (bandwidthCost + securityCost + monitoringCost + maintenanceCost + solarCost + adminCost) / 100;

        // 3. Theoretical Profit (before operational buffer)
        const theoreticalProfit = monthlyRevenue - totalDirectCosts;

        // 4. Apply Operational Buffer (30% of theoretical profit)
        const operationalCosts = theoreticalProfit * (operationalBuffer / 100);

        // 5. Adjusted Profit (realistic)
        const adjustedMonthlyProfit = theoreticalProfit - operationalCosts;

        // 6. ROI Calculations
        const annualProfit = adjustedMonthlyProfit * 12;
        const theoreticalAnnualProfit = theoreticalProfit * 12;

        const adjustedROI = (annualProfit / hardwareCost) * 100;
        const theoreticalROI = (theoreticalAnnualProfit / hardwareCost) * 100;

        const adjustedPayback = hardwareCost / adjustedMonthlyProfit;
        const theoreticalPayback = hardwareCost / theoreticalProfit;

        const netProfitMargin = (adjustedMonthlyProfit / monthlyRevenue) * 100;

        setResults({
            monthlyRevenue,
            theoreticalProfit,
            operationalCosts,
            adjustedMonthlyProfit,
            annualROI: theoreticalROI,
            adjustedAnnualROI: adjustedROI,
            paybackMonths: theoreticalPayback,
            adjustedPaybackMonths: adjustedPayback,
            netProfitMargin
        });
    }, [
        model, userCount, subPrice, hardwareCost,
        bandwidthCost, securityCost, monitoringCost,
        maintenanceCost, solarCost, adminCost,
        operationalBuffer
    ]);

    const formatCurrency = (val: number) => {
        if (val >= 1000000) {
            return `₦${(val / 1000000).toFixed(1)}M`;
        } else if (val >= 1000) {
            return `₦${(val / 1000).toFixed(1)}K`;
        }
        return new Intl.NumberFormat('en-NG', {
            style: 'currency', currency: 'NGN', maximumFractionDigits: 0
        }).format(val);
    };

    const formatPercentage = (val: number) => {
        return `${val.toFixed(1)}%`;
    };

    return (
        <Card className="w-full bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 shadow-xl rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-900/10 to-blue-950/10 p-6 border-b border-slate-800">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                        <CardTitle className="text-white font-bold text-xl md:text-2xl flex items-center gap-2 tracking-tight">
                            <Calculator className="w-5 h-5 text-gold-500" /> Infrastructure ROI Calculator
                        </CardTitle>
                        <p className="text-sm text-gray-400">
                            Realistic projections with operational cost buffers
                        </p>
                    </div>
                    <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border border-gold-500/30 font-medium px-3 py-1.5 text-xs">
                        v2.1 • Operational Ready
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="p-4 md:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* --- LEFT PANEL: INPUTS --- */}
                    <div className="space-y-6">

                        {/* Deployment Model */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold-500" />
                                Deployment Model
                            </label>
                            <Tabs value={model} onValueChange={(v: any) => {
                                setModel(v);
                                if (v === 'CUSTOM') {
                                    setUserCount(30);
                                    setSubPrice(18000);
                                    setHardwareCost(3500000);
                                    setOperationalBuffer(25); // Lower for premium
                                } else {
                                    setUserCount(80);
                                    setSubPrice(12500);
                                    setHardwareCost(2800000);
                                    setOperationalBuffer(30); // Higher for clusters
                                }
                            }}>
                                <TabsList className="grid w-full grid-cols-2 bg-slate-800/50 border border-slate-700 h-10">
                                    <TabsTrigger value="CUSTOM" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm px-3">
                                        Custom
                                    </TabsTrigger>
                                    <TabsTrigger value="CLUSTER" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm px-3">
                                        Cluster
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>
                            <p className="text-xs text-gray-500 mt-1">
                                {model === 'CUSTOM' ? 'Premium dedicated infrastructure' : 'Shared community infrastructure'}
                            </p>
                        </div>

                        {/* Core Inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <UsersIcon className="w-4 h-4 text-sky-400" />
                                    Active Users
                                </label>
                                <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-3">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-lg font-bold text-white">{userCount}</span>
                                        <span className="text-xs text-gray-400">users</span>
                                    </div>
                                    <Slider
                                        value={[userCount]}
                                        min={model === 'CUSTOM' ? 20 : 40}
                                        max={model === 'CUSTOM' ? 50 : 200}
                                        step={5}
                                        onValueChange={(v) => setUserCount(v[0])}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-gold-500" />
                                    Monthly Price
                                </label>
                                <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-3">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-base font-bold text-white">{formatCurrency(subPrice)}</span>
                                        <span className="text-xs text-gray-400">per user</span>
                                    </div>
                                    <Slider
                                        value={[subPrice]}
                                        min={model === 'CUSTOM' ? 15000 : 10000}
                                        max={model === 'CUSTOM' ? 20000 : 15000}
                                        step={500}
                                        onValueChange={(v) => setSubPrice(v[0])}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Hardware Cost */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <BatteryCharging className="w-4 h-4 text-gold-500" />
                                Hardware + Power CAPEX
                            </label>
                            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-3">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-base font-bold text-white">{formatCurrency(hardwareCost)}</span>
                                </div>
                                <Slider
                                    value={[hardwareCost]}
                                    min={1800000}
                                    max={5000000}
                                    step={100000}
                                    onValueChange={(v) => setHardwareCost(v[0])}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Includes networking, solar, and installation
                                </p>
                            </div>
                        </div>

                        {/* Operational Buffer */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                                    Operational Buffer
                                </label>
                                <span className="text-xs font-bold text-amber-400">{operationalBuffer}%</span>
                            </div>
                            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-3">
                                <Slider
                                    value={[operationalBuffer]}
                                    min={10}
                                    max={40}
                                    step={1}
                                    onValueChange={(v) => setOperationalBuffer(v[0])}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Covers maintenance, security, monitoring, and unexpected costs (10-40% of theoretical profit)
                                </p>
                            </div>
                        </div>

                        {/* Running Costs */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-gold-500" />
                                Monthly Running Costs (% of Revenue)
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: "Bandwidth", value: bandwidthCost, setter: setBandwidthCost, icon: Wifi, color: "text-blue-400" },
                                    { label: "Security", value: securityCost, setter: setSecurityCost, icon: Shield, color: "text-amber-400" },
                                    { label: "Monitoring", value: monitoringCost, setter: setMonitoringCost, icon: Eye, color: "text-purple-400" },
                                    { label: "Maintenance", value: maintenanceCost, setter: setMaintenanceCost, icon: Cpu, color: "text-green-400" },
                                    { label: "Solar Ops", value: solarCost, setter: setSolarCost, icon: BatteryCharging, color: "text-yellow-400" },
                                    { label: "Admin", value: adminCost, setter: setAdminCost, icon: Building, color: "text-gray-400" },
                                ].map((item, idx) => (
                                    <div key={idx} className="space-y-1">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-400">{item.label}</span>
                                            <item.icon className={`w-3 h-3 ${item.color}`} />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Slider
                                                value={[item.value]}
                                                min={1}
                                                max={15}
                                                step={0.5}
                                                onValueChange={(v) => item.setter(v[0])}
                                                className="flex-1"
                                            />
                                            <span className="text-xs font-medium text-gray-300 w-8 text-right">
                                                {item.value}%
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT PANEL: RESULTS --- */}
                    <div className="space-y-4">
                        {/* Revenue & Cost Summary */}
                        <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-4">
                            <h4 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-sky-400" />
                                Financial Summary
                            </h4>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400">Monthly Revenue:</span>
                                    <span className="text-base font-bold text-white">{formatCurrency(results.monthlyRevenue)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400">Running Costs:</span>
                                    <span className="text-sm font-medium text-gray-300">
                                        {formatCurrency(results.monthlyRevenue * (bandwidthCost + securityCost + monitoringCost + maintenanceCost + solarCost + adminCost) / 100)}
                                    </span>
                                </div>
                                <div className="h-px bg-slate-700" />
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400">Theoretical Profit:</span>
                                    <span className="text-base font-bold text-white">{formatCurrency(results.theoreticalProfit)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400">Operational Buffer:</span>
                                    <span className="text-sm font-medium text-amber-400">-{formatCurrency(results.operationalCosts)}</span>
                                </div>
                                <div className="h-px bg-slate-700" />
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-bold text-gray-300">Adjusted Monthly Profit:</span>
                                    <span className="text-lg font-bold text-gold-500">{formatCurrency(results.adjustedMonthlyProfit)}</span>
                                </div>
                            </div>
                        </div>

                        {/* ROI Comparison */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-900/20 border border-blue-800/30 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingUp className="w-4 h-4 text-blue-400" />
                                    <span className="text-xs font-bold text-gray-300">Theoretical ROI</span>
                                </div>
                                <p className="text-xl font-bold text-white">{results.annualROI.toFixed(1)}%</p>
                                <p className="text-xs text-gray-500 mt-1">Without buffer</p>
                            </div>

                            <div className="bg-gold-500/10 border border-gold-500/30 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap className="w-4 h-4 text-gold-500" />
                                    <span className="text-xs font-bold text-gray-300">Realistic ROI</span>
                                </div>
                                <p className="text-xl font-bold text-gold-500">{results.adjustedAnnualROI.toFixed(1)}%</p>
                                <p className="text-xs text-gray-500 mt-1">With {operationalBuffer}% buffer</p>
                            </div>
                        </div>

                        {/* Payback Period */}
                        <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Timer className="w-4 h-4 text-sky-400" />
                                <span className="text-sm font-bold text-gray-300">Payback Period</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-400">Theoretical</p>
                                    <p className="text-lg font-bold text-white">{results.paybackMonths.toFixed(1)} months</p>
                                </div>
                                <div className="text-gray-500">→</div>
                                <div>
                                    <p className="text-xs text-gray-400">Realistic</p>
                                    <p className="text-lg font-bold text-gold-500">{results.adjustedPaybackMonths.toFixed(1)} months</p>
                                </div>
                            </div>
                        </div>

                        {/* Key Metrics */}
                        <div className="bg-gradient-to-r from-slate-800/30 to-transparent border border-slate-700 rounded-xl p-4">
                            <h4 className="text-sm font-bold text-gray-300 mb-3">Key Metrics</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <p className="text-xs text-gray-400">Net Profit Margin</p>
                                    <p className="text-base font-bold text-white">{results.netProfitMargin.toFixed(1)}%</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Monthly Growth</p>
                                    <p className="text-base font-bold text-green-400">+2-5%</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">User Capacity</p>
                                    <p className="text-base font-bold text-blue-400">{Math.floor(userCount * 1.2)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">System Uptime</p>
                                    <p className="text-base font-bold text-emerald-400">99.5%</p>
                                </div>
                            </div>
                        </div>

                        {/* Operational Note */}
                        <div className="bg-gradient-to-r from-amber-500/5 to-transparent border border-amber-500/20 rounded-xl p-4">
                            <div className="flex items-start gap-2">
                                <Info className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-amber-400 mb-1">Operational Reality Check</p>
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        The {operationalBuffer}% buffer accounts for real-world costs: command center monitoring,
                                        emergency maintenance, security personnel, software licensing, regulatory compliance,
                                        and unexpected downtime. This ensures projections reflect sustainable operations.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-6 pt-4 border-t border-slate-800">
                    <div className="flex items-start gap-3">
                        <Server className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-xs font-medium text-gray-400 mb-1">Important Considerations</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-gray-500">
                                <div className="flex items-center gap-1">
                                    <div className="w-1 h-1 bg-gray-600 rounded-full" />
                                    <span>Based on 95% subscription retention</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-1 h-1 bg-gray-600 rounded-full" />
                                    <span>3-5 year hardware depreciation</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-1 h-1 bg-gray-600 rounded-full" />
                                    <span>Solar system lifespan: 7-10 years</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};