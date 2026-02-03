import { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { availableLanguages, getCurrentLanguage, setLanguage, type Language } from '@/lib/i18n';

interface LanguageSwitcherProps {
  onLanguageChange?: (language: Language) => void;
  className?: string;
}

export const LanguageSwitcher = ({ onLanguageChange, className = '' }: LanguageSwitcherProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  const handleLanguageSelect = (languageCode: Language, enabled: boolean) => {
    if (!enabled) return;
    
    setCurrentLang(languageCode);
    setLanguage(languageCode);
    setIsOpen(false);
    
    if (onLanguageChange) {
      onLanguageChange(languageCode);
    }
    
    // Reload the page to apply language changes
    window.location.reload();
  };

  const currentLanguage = availableLanguages.find(lang => lang.code === currentLang);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-background border border-border rounded-md hover:bg-muted/50 transition-colors text-sm"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{currentLanguage?.nativeName || 'English'}</span>
        <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full right-0 mt-1 w-56 sm:w-64 bg-background border border-border rounded-md shadow-lg z-20 max-h-80 overflow-y-auto">
            <div className="p-2">
              <div className="text-xs text-muted-foreground mb-2 px-2">
                Select Language
              </div>
              {availableLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageSelect(language.code, language.enabled)}
                  disabled={!language.enabled}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                    language.code === currentLang
                      ? 'bg-primary text-primary-foreground'
                      : language.enabled
                        ? 'hover:bg-muted/50 text-foreground'
                        : 'text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{language.nativeName}</span>
                    <span className="text-muted-foreground text-xs">({language.name})</span>
                  </div>
                  {!language.enabled && (
                    <span className="text-xs bg-muted px-2 py-0.5 rounded">
                      Coming Soon
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};