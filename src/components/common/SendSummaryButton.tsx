import React, { useState } from 'react';
import { Mail, Check, Loader } from 'lucide-react';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

interface SendSummaryButtonProps {
  articleId: string;
}

const SendSummaryButton: React.FC<SendSummaryButtonProps> = ({ articleId }) => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const handleSendSummary = async () => {
    if (!isAuthenticated || !user?.email) {
      alert('Please log in to receive article summaries');
      return;
    }

    setIsSending(true);
    try {
      await api.articles.sendSummaryToEmail(articleId, user.email);
      setIsSent(true);
      
      // Reset the "sent" state after 5 seconds
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    } catch (error) {
      console.error('Failed to send summary:', error);
      alert('Failed to send summary. Please try again later.');
    } finally {
      setIsSending(false);
    }
  };

  if (isSent) {
    return (
      <button className="btn btn-primary flex items-center gap-2" disabled>
        <Check size={16} />
        <span>Summary Sent!</span>
      </button>
    );
  }

  return (
    <button 
      onClick={handleSendSummary}
      disabled={isSending || !isAuthenticated}
      className={`btn ${isAuthenticated ? 'btn-primary' : 'btn-outline opacity-70'} flex items-center gap-2`}
    >
      {isSending ? (
        <>
          <Loader size={16} className="animate-spin" />
          <span>Sending...</span>
        </>
      ) : (
        <>
          <Mail size={16} />
          <span>Send Summary to Email</span>
        </>
      )}
    </button>
  );
};

export default SendSummaryButton;