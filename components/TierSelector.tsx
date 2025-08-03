import React from 'react';
import { useClerk } from '@clerk/nextjs';

const TierSelector: React.FC = () => {
  const { user } = useClerk();

  const handleTierChange = (newTier: string) => {
    if (user) {
      // Update user metadata with the new tier
      user.update({
        publicMetadata: {
          tier: newTier,
        },
      });
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-4">Select Your Tier</h2>
      <div className="flex space-x-4">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => handleTierChange('Basic')}
        >
          Basic
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={() => handleTierChange('Premium')}
        >
          Premium
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => handleTierChange('VIP')}
        >
          VIP
        </button>
      </div>
    </div>
  );
};

export default TierSelector;