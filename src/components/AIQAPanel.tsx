import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Send, Sparkles, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { t } from '@/lib/i18n';

// Better function to parse markdown bold text - only bolding specific marked text
const parseMarkdownBold = (text: string): JSX.Element => {
  // Split on **text** pattern but preserve the bold markers for processing
  const parts = text.split(/(\*\*[^*]+\*\*)/);
  
  return (
    <>
      {parts.map((part, index) => {
        // If this part starts and ends with **, make it bold and remove the markers
        if (part.startsWith('**') && part.endsWith('**')) {
          const boldText = part.slice(2, -2);
          return <strong key={index}>{boldText}</strong>;
        }
        // Otherwise, return as normal text
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIQAPanelProps {
  screenerData: any;
}

export const AIQAPanel = ({ screenerData }: AIQAPanelProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const suggestedQuestions = [
    t('results.aiqa.q1'),
    t('results.aiqa.q2'),
    t('results.aiqa.q3'),
    t('results.aiqa.q4'),
    t('results.aiqa.q5'),
    t('results.aiqa.q6')
  ];

  const askQuestion = async (question: string) => {
    if (!question.trim()) return;

    setLoading(true);
    setError(null);
    
    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: question,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setCurrentQuestion('');

    try {
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const { data, error: functionError } = await supabase.functions.invoke('ai-qa-chat', {
        body: { 
          question, 
          screenerData,
          conversationHistory 
        }
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      // Add AI response
      const aiMessage: Message = {
        role: 'assistant',
        content: data.answer,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error('Error asking question:', err);
      setError(err instanceof Error ? err.message : 'Failed to get answer');
      
      // Add error message
      const errorMessage: Message = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your question. Please try again or consult with a qualified professional.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(currentQuestion);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-2">
        <MessageCircle className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold">Care Journey Coach</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          {t('results.aiqa.badge')}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        Personalized guidance based on your plan and state rules
      </p>

      {messages.length === 0 && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-4">
            {t('results.aiqa.intro')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-left h-auto p-3 whitespace-normal"
                onClick={() => askQuestion(question)}
                disabled={loading}
              >
                {question}
              </Button>
            ))}
          </div>
        </div>
      )}

      {messages.length > 0 && (
        <div className="mb-6 max-h-96 overflow-y-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-primary">Care Journey Coach</span>
                  </div>
                )}
                <div className="text-sm whitespace-pre-wrap">{parseMarkdownBold(message.content)}</div>
                <p className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] p-3 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                  <span className="text-xs font-medium text-primary">Care Journey Coach</span>
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={currentQuestion}
          onChange={(e) => setCurrentQuestion(e.target.value)}
          placeholder={t('results.aiqa.placeholder')}
          disabled={loading}
          className="flex-1"
        />
        <Button type="submit" disabled={loading || !currentQuestion.trim()}>
          <Send className="w-4 h-4" />
        </Button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-4 p-3 bg-background/80 rounded-lg border border-warning/20">
        <p className="text-xs text-muted-foreground">
          {t('results.aiqa.disclaimer')}
        </p>
      </div>
    </Card>
  );
};