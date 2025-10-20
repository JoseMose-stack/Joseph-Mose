
import React, { useState } from 'react';
import { getInvestmentInfo } from '../services/geminiService';

type InvestmentTopic = 'stocks' | 'crypto' | 'bonds';

const InvestmentCard: React.FC<{
  title: string;
  description: string;
  topic: InvestmentTopic;
  onLearnMore: (topic: InvestmentTopic) => void;
  isLoading: boolean;
  activeTopic: InvestmentTopic | null;
}> = ({ title, description, topic, onLearnMore, isLoading, activeTopic }) => (
  <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-lg font-bold text-primary">{title}</h3>
    <p className="text-gray-600 mt-2 mb-4 text-sm">{description}</p>
    <button
      onClick={() => onLearnMore(topic)}
      disabled={isLoading && activeTopic === topic}
      className="bg-white text-primary border border-primary font-semibold py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors disabled:bg-gray-300 disabled:text-gray-500"
    >
        {isLoading && activeTopic === topic ? 'Loading...' : 'Learn More'}
    </button>
  </div>
);


const Investments: React.FC = () => {
    const [info, setInfo] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [activeTopic, setActiveTopic] = useState<InvestmentTopic | null>(null);
    const [selectedTitle, setSelectedTitle] = useState('');

    const handleLearnMore = async (topic: InvestmentTopic) => {
        setIsLoading(true);
        setActiveTopic(topic);
        setInfo(null);
        const topicInfo = await getInvestmentInfo(topic);
        setSelectedTitle(`About ${topic.charAt(0).toUpperCase() + topic.slice(1)} in Kenya`);
        setInfo(topicInfo);
        setIsLoading(false);
        setActiveTopic(null);
    };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-1">Explore Investment Options</h2>
        <p className="text-gray-600 mb-4">Learn about different ways to grow your money in Kenya. All information is AI-generated and for educational purposes only. Please consult a financial advisor.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InvestmentCard 
                title="Stocks" 
                description="Invest in Kenyan companies on the Nairobi Securities Exchange (NSE)." 
                topic="stocks"
                onLearnMore={handleLearnMore}
                isLoading={isLoading}
                activeTopic={activeTopic}
            />
            <InvestmentCard 
                title="Cryptocurrency" 
                description="Explore the world of digital currencies like Bitcoin and Ethereum." 
                topic="crypto"
                onLearnMore={handleLearnMore}
                isLoading={isLoading}
                activeTopic={activeTopic}
            />
            <InvestmentCard 
                title="Government Bonds" 
                description="Lend money to the government and earn a fixed interest. A low-risk option." 
                topic="bonds"
                onLearnMore={handleLearnMore}
                isLoading={isLoading}
                activeTopic={activeTopic}
            />
        </div>
      </div>

      {(isLoading || info) && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          {isLoading && <div className="text-center font-semibold">Loading information...</div>}
          {info && (
            <article className="prose max-w-none">
              <h2 className="text-xl font-bold mb-4">{selectedTitle}</h2>
              <div dangerouslySetInnerHTML={{ __html: info.replace(/\n/g, '<br />') }} />
            </article>
          )}
        </div>
      )}
    </div>
  );
};

export default Investments;
