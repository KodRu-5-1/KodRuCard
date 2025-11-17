
import React, { useState, useMemo, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { CardViewer } from './components/CardViewer';
import { generateCardContent } from './services/geminiService';
import type { CardCategory, CardContent } from './types';
import { SELECTIONS } from './constants';

export default function App() {
  const [category, setCategory] = useState<CardCategory>('Tip');
  const [selection, setSelection] = useState<string>(SELECTIONS['Tip'][0]);
  const [cardContent, setCardContent] = useState<CardContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const selectionOptions = useMemo(() => SELECTIONS[category], [category]);

  const handleCategoryChange = useCallback((newCategory: CardCategory) => {
    setCategory(newCategory);
    setSelection(SELECTIONS[newCategory][0]);
    setCardContent(null);
    setError(null);
  }, []);

  const handleGenerateClick = useCallback(async () => {
    if (!selection) return;

    setIsLoading(true);
    setError(null);
    setCardContent(null);

    try {
      const content = await generateCardContent(category, selection);
      setCardContent(content);
    } catch (err) {
      console.error(err);
      setError('Došlo je do greške prilikom generisanja kartice. Molimo pokušajte ponovo.');
    } finally {
      setIsLoading(false);
    }
  }, [category, selection]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-gray-100 flex flex-col md:flex-row">
      <Sidebar
        category={category}
        onCategoryChange={handleCategoryChange}
        selection={selection}
        onSelectionChange={setSelection}
        selectionOptions={selectionOptions}
        onGenerate={handleGenerateClick}
        isLoading={isLoading}
      />
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <CardViewer
          category={category}
          selection={selection}
          content={cardContent}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
}
