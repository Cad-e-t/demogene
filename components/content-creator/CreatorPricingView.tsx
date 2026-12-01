
import React from 'react';

export const CreatorPricingView = ({ onViewChange }: any) => {
    return (
        <div className="flex-1 h-full overflow-y-auto bg-black p-6 md:p-12 flex flex-col items-center">
            <div className="w-full max-w-6xl">
                <button 
                    onClick={() => onViewChange('billing')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-white mb-8 uppercase tracking-widest transition-colors"
                >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back to Dashboard
                </button>

                <div className="max-w-xl mx-auto mt-12 bg-zinc-900 border border-white/10 rounded-3xl p-8 md:p-10 text-center">
                    <h1 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">
                        Credit Payments Closed
                    </h1>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-8">
                        Crappik is no longer accepting credit payments. Any existing credits in your account remain available to use.
                    </p>
                    <button
                        onClick={() => onViewChange('billing')}
                        className="px-6 py-3 bg-white text-black font-black rounded-xl hover:bg-zinc-200 transition uppercase tracking-widest text-xs"
                    >
                        Return to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};
