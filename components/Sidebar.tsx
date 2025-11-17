
import React from 'react';
import type { CardCategory } from '../types';
import { CATEGORIES } from '../constants';

interface SidebarProps {
  category: CardCategory;
  onCategoryChange: (category: CardCategory) => void;
  selection: string;
  onSelectionChange: (selection: string) => void;
  selectionOptions: string[];
  onGenerate: () => void;
  isLoading: boolean;
}

const Label: React.FC<{htmlFor: string; children: React.ReactNode}> = ({htmlFor, children}) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-indigo-300 mb-2">{children}</label>
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
    <select {...props} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out">
        {props.children}
    </select>
);

export const Sidebar: React.FC<SidebarProps> = ({
  category,
  onCategoryChange,
  selection,
  onSelectionChange,
  selectionOptions,
  onGenerate,
  isLoading,
}) => {
  return (
    <aside className="w-full md:w-80 lg:w-96 bg-gray-800/50 backdrop-blur-sm p-6 md:p-8 border-r border-gray-700/50 flex-shrink-0">
      <div className="sticky top-8">
        <h1 className="text-2xl font-bold text-white mb-2">Human Design</h1>
        <h2 className="text-lg text-indigo-300 mb-8">Generator Kartica</h2>

        <div className="space-y-6">
          <div>
            <Label htmlFor="category-select">1. Izaberi kategoriju</Label>
            <Select
              id="category-select"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value as CardCategory)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="selection-select">2. Izaberi stavku</Label>
            <Select
              id="selection-select"
              value={selection}
              onChange={(e) => onSelectionChange(e.target.value)}
            >
              {selectionOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-10">
          <button
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 flex items-center justify-center shadow-lg shadow-indigo-600/30"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generisanje...
              </>
            ) : (
              'Generiši Karticu'
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
