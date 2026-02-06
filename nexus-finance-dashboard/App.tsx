
import React, { useState } from 'react';
import { Screen } from './types';
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import WalletScreen from './screens/WalletScreen';
import ProfileScreen from './screens/ProfileScreen';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <HomeScreen />;
      case Screen.STATS:
        return <StatsScreen />;
      case Screen.WALLET:
        return <WalletScreen />;
      case Screen.PROFILE:
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="relative flex h-screen w-full max-w-[430px] mx-auto flex-col overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
      {/* Notch / Status Bar Spacer */}
      <div className="absolute top-0 w-full h-8 flex justify-center items-start pt-2 pointer-events-none z-[60]">
        <div className="w-28 h-7 bg-black rounded-full"></div>
      </div>

      <main className="flex-1 overflow-y-auto hide-scrollbar">
        {renderScreen()}
      </main>

      <Navbar activeScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
};

export default App;
