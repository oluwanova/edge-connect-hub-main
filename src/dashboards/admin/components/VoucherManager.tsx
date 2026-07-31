// src/dashboards/admin/components/VoucherManager.tsx

import React, { useState, useEffect, useCallback } from 'react';
import { 
  addBulkVouchers, 
  getAllActiveVouchers, 
  getAllUsedVouchers,
  getVoucherStats,
  deleteVoucher,
  markVoucherAsUsed,
  getVouchersByPlan
} from '../../../features/edgelinks/services/voucherService';
import { VOUCHER_PLANS, Voucher, VoucherStats as VoucherStatsType } from '../../../features/edgelinks/types/voucher.types';
import { VoucherStatusBadge } from '../../../features/edgelinks/components/VoucherStatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Papa from 'papaparse';

export const VoucherManager: React.FC = () => {
  const [activeVouchers, setActiveVouchers] = useState<Voucher[]>([]);
  const [usedVouchers, setUsedVouchers] = useState<Voucher[]>([]);
  const [stats, setStats] = useState<VoucherStatsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('monthly');
  const [activeTab, setActiveTab] = useState<'active' | 'used'>('active');
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number; status: string } | null>(null);
  const [importResult, setImportResult] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({ show: false, message: '', type: 'success' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [active, used, statsData] = await Promise.all([
        getAllActiveVouchers(),
        getAllUsedVouchers(),
        getVoucherStats(),
      ]);
      setActiveVouchers(active);
      setUsedVouchers(used);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading voucher data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Parse CSV/Excel file and extract voucher codes
  const parseFile = (file: File): Promise<string[]> => {
    return new Promise((resolve, reject) => {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      
      // Handle CSV files
      if (fileExtension === 'csv') {
        Papa.parse(file, {
          header: false,
          skipEmptyLines: true,
          complete: (results) => {
            const allData = results.data as string[][];
            const codes: string[] = [];
            
            // Scan all cells for voucher-like patterns
            const voucherRegex = /([A-Z0-9]{4,}-[A-Z0-9]{4,}-[A-Z0-9]{4,})|([A-Z0-9]{6,})/gi;
            
            allData.forEach(row => {
              row.forEach(cell => {
                if (cell && typeof cell === 'string') {
                  const matches = cell.match(voucherRegex);
                  if (matches) {
                    matches.forEach(m => codes.push(m.toUpperCase().trim()));
                  }
                }
              });
            });
            
            resolve([...new Set(codes)]);
          },
          error: (error) => reject(error)
        });
      } 
      // Handle TXT files (plain text)
      else if (fileExtension === 'txt') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          const voucherRegex = /([A-Z0-9]{4,}-[A-Z0-9]{4,}-[A-Z0-9]{4,})|([A-Z0-9]{6,})/gi;
          const matches = content.match(voucherRegex) || [];
          const codes = [...new Set(matches.map(m => m.toUpperCase().trim()))];
          resolve(codes);
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
      } 
      else {
        reject(new Error('Unsupported file format. Please upload CSV or TXT file.'));
      }
    });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const processFile = async (file: File) => {
    setImporting(true);
    setUploadProgress({ current: 0, total: 0, status: 'Parsing file...' });
    
    try {
      // Parse the file
      const codes = await parseFile(file);
      
      if (codes.length === 0) {
        setImportResult({ 
          show: true, 
          message: 'No valid voucher codes found in the file. Please check the format.', 
          type: 'error' 
        });
        setImporting(false);
        setUploadProgress(null);
        setTimeout(() => setImportResult({ show: false, message: '', type: 'success' }), 4000);
        return;
      }

      setUploadProgress({ current: 0, total: codes.length, status: `Found ${codes.length} voucher codes. Importing...` });

      // Import in batches to avoid Firestore limits
      const batchSize = 100;
      let imported = 0;
      let failed = 0;

      for (let i = 0; i < codes.length; i += batchSize) {
        const batch = codes.slice(i, i + batchSize);
        setUploadProgress({ 
          current: Math.min(i + batchSize, codes.length), 
          total: codes.length, 
          status: `Importing ${i + batchSize} of ${codes.length}...` 
        });
        
        const result = await addBulkVouchers(batch, selectedPlan);
        imported += result.imported;
        failed += result.failed;
      }

      setImportResult({ 
        show: true, 
        message: `✅ Successfully imported: ${imported} | ❌ Failed: ${failed}`, 
        type: 'success' 
      });
      
      await loadData();
      
    } catch (error: any) {
      console.error('Error importing file:', error);
      setImportResult({ show: true, message: `Error: ${error.message}`, type: 'error' });
    } finally {
      setImporting(false);
      setUploadProgress(null);
      setTimeout(() => setImportResult({ show: false, message: '', type: 'success' }), 4000);
    }
  };

  const handleDeleteVoucher = async (voucherId: string, voucherCode: string) => {
    if (!confirm(`Delete voucher ${voucherCode}? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteVoucher(voucherId);
      await loadData();
    } catch (error) {
      console.error('Error deleting voucher:', error);
      alert('Failed to delete voucher. Please try again.');
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-400">Loading vouchers...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Voucher Management</h2>
        <Button
          onClick={loadData}
          variant="outline"
          className="border-slate-700 text-gray-400 hover:text-white"
        >
          Refresh
        </Button>
      </div>

      {/* Import Result Toast */}
      {importResult.show && (
        <div className={`fixed top-24 right-4 z-50 p-4 rounded-lg shadow-lg ${importResult.type === 'success' ? 'bg-emerald-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
          {importResult.message}
        </div>
      )}

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <p className="text-gray-400 text-sm">Total Vouchers</p>
              <p className="text-2xl font-bold text-white">{stats.totalVouchers}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <p className="text-gray-400 text-sm">Available</p>
              <p className="text-2xl font-bold text-emerald-500">{stats.activeVouchers}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <p className="text-gray-400 text-sm">Sold</p>
              <p className="text-2xl font-bold text-gray-400">{stats.usedVouchers}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <p className="text-gray-400 text-sm">Expired</p>
              <p className="text-2xl font-bold text-red-500">{stats.expiredVouchers}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Import Vouchers Section - File Upload */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Import Vouchers from TP-Link Export</CardTitle>
          <p className="text-gray-400 text-sm">Upload CSV or TXT file exported from your TP-Link controller</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Select Plan</label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full md:w-64 px-3 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-gold-500"
                disabled={importing}
              >
                <option value="12hour">12 Hours</option>
                <option value="24hour">24 Hours</option>
                <option value="weekly">Weekly (7 days)</option>
                <option value="monthly">Monthly (30 days)</option>
              </select>
            </div>

            {/* File Upload Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                dragActive ? 'border-gold-500 bg-gold-500/10' : 'border-slate-700 bg-slate-900/30'
              } ${importing ? 'opacity-50 pointer-events-none' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="voucher-file"
                accept=".csv,.txt"
                onChange={handleFileUpload}
                className="hidden"
                disabled={importing}
              />
              <label
                htmlFor="voucher-file"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <div className="p-4 rounded-full bg-gold-500/20">
                  <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium">Drop your CSV/TXT file here or click to browse</p>
                  <p className="text-gray-500 text-sm mt-1">Supports .csv and .txt files from TP-Link export</p>
                </div>
              </label>
            </div>

            {/* Upload Progress */}
            {uploadProgress && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{uploadProgress.status}</span>
                  <span className="text-gray-400">{uploadProgress.current} / {uploadProgress.total}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gold-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <div className="bg-slate-900/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-2">📋 Instructions:</p>
              <ol className="text-xs text-gray-500 space-y-1 list-decimal list-inside">
                <li>Export vouchers from your TP-Link controller as CSV or TXT</li>
                <li>Select the plan type for these vouchers</li>
                <li>Drag and drop or click to upload the file</li>
                <li>The system will automatically extract all voucher codes</li>
                <li>Vouchers will be added to inventory and available for purchase</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats by Plan */}
      {stats && stats.byPlan && stats.byPlan.length > 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Vouchers by Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-2 text-gray-400">Plan</th>
                    <th className="text-center py-2 text-gray-400">Available</th>
                    <th className="text-center py-2 text-gray-400">Sold</th>
                    <th className="text-center py-2 text-gray-400">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.byPlan.map((plan) => (
                    <tr key={plan.planId} className="border-b border-slate-700/50">
                      <td className="py-2 text-white">{plan.planName}</td>
                      <td className="text-center text-emerald-500">{plan.active}</td>
                      <td className="text-center text-gray-400">{plan.used}</td>
                      <td className="text-center text-white">{plan.active + plan.used}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Vouchers List Tabs */}
      <Card className="bg-slate-800/50 border-slate-700">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'active' | 'used')}>
          <TabsList className="bg-slate-900 border-slate-700 ml-4 mt-4">
            <TabsTrigger value="active">Available ({activeVouchers.length})</TabsTrigger>
            <TabsTrigger value="used">Sold ({usedVouchers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="p-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-gray-400">Code</th>
                  <th className="text-left py-2 text-gray-400">Plan</th>
                  <th className="text-left py-2 text-gray-400">Price</th>
                  <th className="text-left py-2 text-gray-400">Expires</th>
                  <th className="text-left py-2 text-gray-400">Status</th>
                  <th className="text-left py-2 text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeVouchers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-500">
                      No available vouchers. Upload a CSV file above.
                    </td>
                  </tr>
                ) : (
                  activeVouchers.map((voucher) => (
                    <tr key={voucher.id} className="border-b border-slate-700/50">
                      <td className="py-2 font-mono text-sm text-white">{voucher.code}</td>
                      <td className="py-2 text-gray-300">{voucher.planName}</td>
                      <td className="py-2 text-gray-300">₦{voucher.price.toLocaleString()}</td>
                      <td className="py-2 text-gray-300">{formatDate(voucher.expiresAt)}</td>
                      <td className="py-2">
                        <VoucherStatusBadge status={voucher.status} size="sm" />
                      </td>
                      <td className="py-2">
                        <button
                          onClick={() => handleDeleteVoucher(voucher.id, voucher.code)}
                          className="text-red-500 hover:text-red-400 text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </TabsContent>

          <TabsContent value="used" className="p-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-gray-400">Code</th>
                  <th className="text-left py-2 text-gray-400">Plan</th>
                  <th className="text-left py-2 text-gray-400">Buyer</th>
                  <th className="text-left py-2 text-gray-400">Purchased</th>
                  <th className="text-left py-2 text-gray-400">Expires</th>
                  <th className="text-left py-2 text-gray-400">Status</th>
                 </tr>
              </thead>
              <tbody>
                {usedVouchers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-500">
                      No sold vouchers yet.
                    </td>
                  </tr>
                ) : (
                  usedVouchers.map((voucher) => (
                    <tr key={voucher.id} className="border-b border-slate-700/50">
                      <td className="py-2 font-mono text-sm text-white">{voucher.code}</td>
                      <td className="py-2 text-gray-300">{voucher.planName}</td>
                      <td className="py-2 text-gray-300">
                        {voucher.usedBy?.userName || voucher.usedBy?.userEmail || 'Unknown'}
                      </td>
                      <td className="py-2 text-gray-300">
                        {voucher.usedBy?.usedAt ? formatDate(voucher.usedBy.usedAt) : 'N/A'}
                      </td>
                      <td className="py-2 text-gray-300">{formatDate(voucher.expiresAt)}</td>
                      <td className="py-2">
                        <VoucherStatusBadge status={voucher.status} size="sm" />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
};