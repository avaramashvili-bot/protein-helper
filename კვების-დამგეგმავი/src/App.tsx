/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Utensils, Info, CheckCircle2, AlertCircle } from 'lucide-react';

interface MealItem {
  id: string;
  name: string;
  protein: number;
}

const BREAKFAST_ITEMS: MealItem[] = [
  { id: 'b1', name: 'ოსპი', protein: 24 },
  { id: 'b2', name: 'ვერმიშელი', protein: 10 },
  { id: 'b3', name: 'მაკარონი', protein: 10 },
  { id: 'b4', name: 'წიწიბურა სიმინდით', protein: 12 },
];

const LUNCH_ITEMS: MealItem[] = [
  { id: 'l1', name: 'ლობიო', protein: 36 },
  { id: 'l2', name: 'კარტოფილი სალათით', protein: 10 },
  { id: 'l3', name: 'წიწიბურა სიმინდით', protein: 12 },
];

const DINNER_ITEMS: MealItem[] = [
  { id: 'd1', name: 'ოსპი', protein: 24 },
  { id: 'd2', name: 'ვერმიშელი', protein: 10 },
  { id: 'd3', name: 'მაკარონი', protein: 10 },
  { id: 'd4', name: 'წიწიბურა სიმინდით', protein: 12 },
];

const TARGET_MIN = 40;
const TARGET_MAX = 60;

export default function App() {
  const [breakfast, setBreakfast] = useState<MealItem | null>(null);
  const [lunch, setLunch] = useState<MealItem | null>(null);
  const [dinner, setDinner] = useState<MealItem | null>(null);

  // Filter Lunch based on selected Breakfast
  const availableLunch = useMemo(() => {
    if (!breakfast) return LUNCH_ITEMS;
    return LUNCH_ITEMS.filter((l) => {
      // Check if there's at least one dinner item that makes the total 40-60
      return DINNER_ITEMS.some((d) => {
        const total = breakfast.protein + l.protein + d.protein;
        return total >= TARGET_MIN && total <= TARGET_MAX;
      });
    });
  }, [breakfast]);

  // Filter Dinner based on selected Breakfast and Lunch
  const availableDinner = useMemo(() => {
    if (!breakfast || !lunch) return DINNER_ITEMS;
    return DINNER_ITEMS.filter((d) => {
      const total = breakfast.protein + lunch.protein + d.protein;
      return total >= TARGET_MIN && total <= TARGET_MAX;
    });
  }, [breakfast, lunch]);

  const totalProtein = (breakfast?.protein || 0) + (lunch?.protein || 0) + (dinner?.protein || 0);
  const isComplete = breakfast && lunch && dinner;
  const isValid = totalProtein >= TARGET_MIN && totalProtein <= TARGET_MAX;

  const reset = () => {
    setBreakfast(null);
    setLunch(null);
    setDinner(null);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight mb-4"
          >
            კვების დამგეგმავი
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 flex items-center justify-center gap-2"
          >
            <Info size={16} />
            შეადგინეთ მენიუ 40-60გ ცილის მისაღებად
          </motion.p>
        </header>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Breakfast Selection */}
          <MealSection
            title="საუზმე"
            items={BREAKFAST_ITEMS}
            selected={breakfast}
            onSelect={(item) => {
              setBreakfast(item);
              setLunch(null);
              setDinner(null);
            }}
            active={true}
          />

          {/* Lunch Selection */}
          <MealSection
            title="სადილი"
            items={availableLunch}
            selected={lunch}
            onSelect={(item) => {
              setLunch(item);
              setDinner(null);
            }}
            active={!!breakfast}
            disabledMessage="ჯერ აირჩიეთ საუზმე"
          />

          {/* Dinner Selection */}
          <MealSection
            title="ვახშამი"
            items={availableDinner}
            selected={dinner}
            onSelect={setDinner}
            active={!!lunch}
            disabledMessage="ჯერ აირჩიეთ სადილი"
          />

          {/* Results Card */}
          <motion.div 
            layout
            className="mt-12 bg-white rounded-3xl p-8 shadow-sm border border-black/5"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-sm uppercase tracking-widest text-gray-400 font-semibold mb-1">ჯამური ცილა</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-light tracking-tighter">{totalProtein}</span>
                  <span className="text-xl text-gray-400 font-medium">გრამი</span>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-4">
                <AnimatePresence mode="wait">
                  {isComplete ? (
                    <motion.div
                      key="complete"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium ${
                        isValid ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
                      }`}
                    >
                      {isValid ? (
                        <>
                          <CheckCircle2 size={20} />
                          <span>ნორმაა</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={20} />
                          <span>არასწორი ჯამი</span>
                        </>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="incomplete"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-gray-400 italic text-sm"
                    >
                      შეავსეთ ყველა ველი
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={reset}
                  className="text-sm font-medium text-gray-400 hover:text-black transition-colors underline underline-offset-4"
                >
                  გასუფთავება
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8 h-2 w-full bg-gray-100 rounded-full overflow-hidden relative">
              <motion.div 
                className={`absolute inset-y-0 left-0 rounded-full transition-colors duration-500 ${
                  totalProtein > TARGET_MAX ? 'bg-red-400' : totalProtein >= TARGET_MIN ? 'bg-emerald-400' : 'bg-indigo-400'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((totalProtein / TARGET_MAX) * 100, 100)}%` }}
              />
              {/* Target Range Markers */}
              <div 
                className="absolute top-0 bottom-0 border-l-2 border-white/50 z-10" 
                style={{ left: `${(TARGET_MIN / TARGET_MAX) * 100}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-mono uppercase tracking-tighter">
              <span>0გ</span>
              <span style={{ marginLeft: `${(TARGET_MIN / TARGET_MAX) * 100}%`, transform: 'translateX(-50%)' }}>მიზანი: {TARGET_MIN}გ</span>
              <span>მაქს: {TARGET_MAX}გ</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

interface MealSectionProps {
  title: string;
  items: MealItem[];
  selected: MealItem | null;
  onSelect: (item: MealItem) => void;
  active: boolean;
  disabledMessage?: string;
}

function MealSection({ title, items, selected, onSelect, active, disabledMessage }: MealSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${!active ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex justify-between items-center mb-2 px-1">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">{title}</h2>
        {selected && (
          <motion.span 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded"
          >
            +{selected.protein}გ
          </motion.span>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => active && setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between p-5 bg-white rounded-2xl border transition-all duration-200 ${
            isOpen ? 'border-black ring-4 ring-black/5' : 'border-black/5 hover:border-black/20'
          } ${selected ? 'shadow-sm' : ''}`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${selected ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}`}>
              <Utensils size={18} />
            </div>
            <span className={`font-medium ${selected ? 'text-black' : 'text-gray-400'}`}>
              {selected ? selected.name : active ? 'აირჩიეთ კერძი' : disabledMessage}
            </span>
          </div>
          <ChevronDown size={20} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute z-50 top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden"
            >
              <div className="max-h-60 overflow-y-auto p-2">
                {items.length > 0 ? (
                  items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelect(item);
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors group"
                    >
                      <span className="font-medium group-hover:translate-x-1 transition-transform">{item.name}</span>
                      <span className="text-xs font-mono text-gray-400">{item.protein}გ</span>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-gray-400 italic">
                    შესაბამისი ვარიანტები არ მოიძებნა
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
