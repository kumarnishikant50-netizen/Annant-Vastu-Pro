import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, Download, FileText, ArrowLeft } from 'lucide-react';
import { commonItems, vastuItemRules, evaluateItem, ReportItem } from '../lib/vastuReportData';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

const zoneSystems = {
  8: ["Center", "North", "NE", "East", "SE", "South", "SW", "West", "NW"],
  16: ["Center", "North", "NNE", "NE", "ENE", "East", "ESE", "SE", "SSE", "South", "SSW", "SW", "WSW", "West", "WNW", "NW", "NNW"],
  32: [
    "Center",
    "N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8",
    "E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8",
    "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8",
    "W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"
  ]
};

export default function ManualReport() {
  const [items, setItems] = useState<ReportItem[]>([]);
  const [zoneType, setZoneType] = useState<8 | 16 | 32>(16);
  const [formData, setFormData] = useState({
    item: commonItems[0],
    direction: zoneSystems[16][0],
    color: '',
    bedHeadPosition: ''
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: ReportItem = {
      id: Math.random().toString(36).substr(2, 9),
      item: formData.item,
      direction: formData.direction,
      color: formData.color,
      bedHeadPosition: formData.bedHeadPosition
    };
    setItems([...items, newItem]);
    setFormData({ ...formData, color: '', bedHeadPosition: '' }); // Reset color and bed head position
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleZoneTypeChange = (type: 8 | 16 | 32) => {
    setZoneType(type);
    setFormData({ ...formData, direction: zoneSystems[type][0] });
  };

  return (
    <div className="space-y-8 print:space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4 print:hidden">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-serif text-amber-50 mb-2 print:text-black">Manual Project Report</h1>
          <p className="text-zinc-400 print:text-gray-600">Add items and their directions to generate a comprehensive Vastu report.</p>
        </div>
        <div className="flex gap-4 print:hidden">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-zinc-200 rounded-lg hover:bg-zinc-700 transition-colors border border-zinc-700"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm print:hidden">
        <h2 className="text-xl font-serif text-amber-400 mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5" /> Add Data
        </h2>
        <form onSubmit={handleAddItem} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Item</label>
            <input
              list="vastu-items"
              value={formData.item}
              onChange={(e) => setFormData({ ...formData, item: e.target.value })}
              placeholder="Select or type an item..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
            />
            <datalist id="vastu-items">
              {commonItems.map(item => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Zone System</label>
            <div className="flex bg-zinc-950 rounded-lg border border-zinc-800 p-1">
              {[8, 16, 32].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleZoneTypeChange(type as 8 | 16 | 32)}
                  className={clsx(
                    "flex-1 py-1.5 text-sm font-medium rounded-md transition-colors",
                    zoneType === type ? "bg-amber-500/20 text-amber-400" : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Direction</label>
            <select
              value={formData.direction}
              onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
            >
              {zoneSystems[zoneType].map(dir => (
                <option key={dir} value={dir}>{dir}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Colour (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Red, Blue"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
            />
          </div>

          {formData.item.toLowerCase().includes('bed') && (
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Head Direction (Sleeping)</label>
              <select
                value={formData.bedHeadPosition}
                onChange={(e) => setFormData({ ...formData, bedHeadPosition: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
              >
                <option value="">Select Direction</option>
                <option value="North">North</option>
                <option value="East">East</option>
                <option value="South">South</option>
                <option value="West">West</option>
              </select>
            </div>
          )}

          <div className="md:col-span-4 flex justify-end mt-2">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-zinc-950 font-medium rounded-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </button>
          </div>
        </form>
      </div>

      {/* Report Table */}
      {items.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl overflow-hidden backdrop-blur-sm print:bg-white print:border-gray-200 print:shadow-none">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400 print:text-black">
              <thead className="text-xs text-zinc-300 uppercase bg-zinc-950/50 border-b border-zinc-800 print:bg-gray-100 print:text-gray-800 print:border-gray-300">
                <tr>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">S.No</th>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">Item</th>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">Direction</th>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">Correct Direction</th>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">Colour</th>
                  <th className="px-4 py-4 font-medium border-r border-zinc-800/50 print:border-gray-300">Effect</th>
                  <th className="px-4 py-4 font-medium w-64 border-r border-zinc-800/50 print:border-gray-300">Reason of Effect</th>
                  <th className="px-4 py-4 font-medium min-w-[300px] border-r border-zinc-800/50 print:border-gray-300">Remedies</th>
                  <th className="px-4 py-4 font-medium text-right print:hidden">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50 print:divide-gray-300">
                {items.map((item, index) => {
                  const evaluation = evaluateItem(item.item, item.direction, item.color, item.bedHeadPosition);
                  return (
                    <motion.tr 
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="hover:bg-zinc-800/20 transition-colors print:hover:bg-transparent"
                    >
                      <td className="px-4 py-4 border-r border-zinc-800/50 print:border-gray-300">{index + 1}</td>
                      <td className="px-4 py-4 font-medium text-zinc-200 print:text-black border-r border-zinc-800/50 print:border-gray-300">
                        {item.item}
                        {item.bedHeadPosition && (
                          <div className="text-xs text-zinc-500 mt-1 font-normal">Head: {item.bedHeadPosition}</div>
                        )}
                      </td>
                      <td className="px-4 py-4 border-r border-zinc-800/50 print:border-gray-300">
                        <span className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 text-xs border border-zinc-700 print:bg-transparent print:border-none print:p-0 print:text-black">
                          {item.direction}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-emerald-400 print:text-green-700 border-r border-zinc-800/50 print:border-gray-300">{evaluation.correctDirection}</td>
                      <td className="px-4 py-4 border-r border-zinc-800/50 print:border-gray-300">{item.color || '-'}</td>
                      <td className="px-4 py-4 border-r border-zinc-800/50 print:border-gray-300">
                        <span className={clsx(
                          "px-2 py-1 rounded text-xs font-medium border print:border-none print:p-0",
                          evaluation.isCorrect 
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 print:bg-transparent print:text-green-700" 
                            : "bg-rose-500/10 text-rose-400 border-rose-500/20 print:bg-transparent print:text-red-700"
                        )}>
                          {evaluation.effect}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-zinc-300 print:text-black border-r border-zinc-800/50 print:border-gray-300">{evaluation.reason}</td>
                      <td className="px-4 py-4 border-r border-zinc-800/50 print:border-gray-300">
                        <ul className="space-y-1 text-xs">
                          <li><span className="text-amber-500/80 print:text-gray-600 font-semibold">(a) Colour:</span> {evaluation.remedies.color}</li>
                          <li><span className="text-amber-500/80 print:text-gray-600 font-semibold">(b) Metal:</span> {evaluation.remedies.metal}</li>
                          <li><span className="text-amber-500/80 print:text-gray-600 font-semibold">(c) Yantra:</span> {evaluation.remedies.yantra}</li>
                          <li><span className="text-amber-500/80 print:text-gray-600 font-semibold">(d) Pooja:</span> {evaluation.remedies.pooja}</li>
                          <li><span className="text-amber-500/80 print:text-gray-600 font-semibold">(e) Others:</span> {evaluation.remedies.others}</li>
                        </ul>
                      </td>
                      <td className="px-4 py-4 text-right print:hidden">
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 text-zinc-500 hover:text-red-400 transition-colors rounded-lg hover:bg-zinc-800/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
