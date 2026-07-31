///C:\Users\Khenzho\Desktop\edge-connect-hub-main\edge-connect-hub-main\src\components\marketing\RevenueSplitGraph.tsx
import React from 'react';

export const RevenueSplitGraph = () => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-3">
        {/* Operations & Maintenance */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Operations & Maintenance</span>
            <span className="text-white font-bold">50%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '50%' }} />
          </div>
        </div>

        {/* Community Reinvestment */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Community Pool</span>
            <span className="text-white font-bold">30%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '30%' }} />
          </div>
        </div>

        {/* Stakeholder Rewards */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Stakeholder Rewards</span>
            <span className="text-white font-bold">20%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gold-500 rounded-full" style={{ width: '20%' }} />
          </div>
        </div>

        {/* Breakdown */}
        <div className="mt-6 pt-6 border-t border-slate-800">
          <p className="text-xs text-gray-600 mb-3">Rewards distribution (of the 20%):</p>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="p-2 bg-purple-500/10 rounded">
              <p className="text-purple-400 font-bold">Landlord</p>
              <p className="text-white">40-60%</p>
            </div>
            <div className="p-2 bg-gold-500/10 rounded">
              <p className="text-gold-400 font-bold">Champion</p>
              <p className="text-white">25-35%</p>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded">
              <p className="text-emerald-400 font-bold">Caretaker</p>
              <p className="text-white">15-25%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};