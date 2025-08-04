import React, { useState } from 'react';
import { Globe, Loader } from 'lucide-react';
import { api } from '../../utils/api';

interface TranslateButtonProps {
  onTranslate: (translatedText: string) => void;
  originalText: string;
  isTranslated: boolean;
}

const TranslateButton: React.FC<TranslateButtonProps> = ({ 
  onTranslate, 
  originalText,
  isTranslated
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (isTranslated) {
      // If already translated, restore original text
      onTranslate(originalText);
      return;
    }

    setIsLoading(true);
    try {
      const translatedText = await api.translation.translateToHindi(originalText);
      onTranslate(translatedText);
    } catch (error) {
      console.error('Translation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleTranslate}
      disabled={isLoading}
      className="translate-btn"
    >
      {isLoading ? (
        <>
          <Loader size={14} className="animate-spin" />
          <span>Translating...</span>
        </>
      ) : (
        <>
          <Globe size={14} />
          <span>{isTranslated ? 'Show English' : 'हिंदी में पढ़ें'}</span>
        </>
      )}
    </button>
  );
};

export default TranslateButton;