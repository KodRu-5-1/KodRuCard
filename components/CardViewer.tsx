import React from 'react';
import type { CardCategory, CardContent } from '../types';
import { BodyGraph } from './BodyGraph';
import { Spinner } from './Spinner';

interface CardViewerProps {
  category: CardCategory;
  selection: string;
  content: CardContent | null;
  isLoading: boolean;
  error: string | null;
}

const Card: React.FC<{children: React.ReactNode}> = ({ children }) => (
    <div className="w-[375px] h-[750px] bg-gray-800/70 backdrop-blur-xl border border-gray-600/50 rounded-[40px] shadow-2xl shadow-black/50 overflow-hidden flex flex-col p-4 relative transition-all duration-500 ease-in-out">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-gray-900 rounded-b-xl"></div>
        <div className="flex-grow pt-8 overflow-y-auto scrollbar-hide">
            {children}
        </div>
    </div>
);

const CardHeader: React.FC<{title: string; subtitle?: string}> = ({ title, subtitle }) => (
    <div className="text-center p-4 border-b border-indigo-500/20 mb-4">
        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300">
            {title}
        </h3>
        {subtitle && <p className="text-indigo-300 text-sm mt-1">{subtitle}</p>}
    </div>
);

const CardSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div className="mb-4">
        <h4 className="font-semibold text-indigo-300 mb-2">{title}</h4>
        <p className="text-gray-300 text-sm leading-relaxed">{children}</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="text-center text-gray-400 flex flex-col items-center justify-center h-full px-4">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <h3 className="text-xl font-semibold mb-2 text-gray-200">Dobrodošli u Generator Kartica</h3>
        <p className="max-w-md">Izaberite kategoriju i stavku sa leve strane, a zatim kliknite na 'Generiši Karticu' da biste kreirali svoju Human Design karticu.</p>
    </div>
);


export const CardViewer: React.FC<CardViewerProps> = ({ category, selection, content, isLoading, error }) => {
  const renderDescription = () => {
    if (!content?.opis) return null;

    let title = "Opis";
    switch(category) {
        case 'Tip':
            title = "Aura & Uloga";
            break;
        case 'Strategija':
            title = "Funkcionisanje Strategije";
            break;
        case 'Autoritet':
            title = "Donošenje Odluka";
            break;
    }
    
    return <CardSection title={title}>{content.opis}</CardSection>;
  };
  
  const renderContent = () => {
    if (isLoading) return <div className="flex items-center justify-center h-full"><Spinner /></div>;
    if (error) return <div className="flex items-center justify-center h-full text-center text-red-400 p-4">{error}</div>;
    if (!content) return <InitialState />;

    return (
        <div className="p-2 animate-fade-in">
            <CardHeader title={content.naslov} subtitle={
                category === 'Kapija' ? `Kapija ${selection} | ${content.centar}` :
                category === 'Kanal' ? selection.split(' ')[0] : ''
            } />
            <div className="space-y-4 px-2">
                {renderDescription()}
                {content.uloga && <CardSection title="Uloga u Svetu">{content.uloga}</CardSection>}
                {content.opisKanala && <CardSection title="Dar Kanala">{content.opisKanala}</CardSection>}
                {content.definisano && content.nedefinisano && (
                    <>
                        <CardSection title="Definisan">{content.definisano}</CardSection>
                        <CardSection title="Nedefinisan">{content.nedefinisano}</CardSection>
                    </>
                )}
                {content.tema && <CardSection title="Tema">{content.tema}</CardSection>}
                {content.prednost && <CardSection title="Prednost">{content.prednost}</CardSection>}
                {content.izazov && <CardSection title="Izazov">{content.izazov}</CardSection>}
                {category === 'Kapija' && (
                    <div className="pt-4">
                        <BodyGraph highlightedGate={selection} highlightedCenter={content.centar || ''} />
                    </div>
                )}
            </div>
        </div>
    );
  };
  
  return (
    <div className="flex items-center justify-center">
        <Card>
            {renderContent()}
        </Card>
    </div>
  );
};