import React from 'react';
import { SAMPLE_WEDDINGS } from './config/sampleWeddings';
import { PremiumThemeProvider } from './themes/ThemeProvider';
import { PremiumInvitationTemplate } from './components/premium/PremiumInvitationTemplate';

export const App: React.FC = () => {
  const activeWedding = SAMPLE_WEDDINGS.editorialRose;

  return (
    <PremiumThemeProvider
      initialPresetId={activeWedding.theme.presetId}
      initialCustomTokens={activeWedding.theme.customTokens}
    >
      <PremiumInvitationTemplate config={activeWedding} />
    </PremiumThemeProvider>
  );
};

export default App;
