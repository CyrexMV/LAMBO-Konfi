import React, { useCallback, useState } from 'react';
import { ConfiguratorScreen, PrimaryArea } from './components/ConfiguratorScreen';
import { IntroScreen } from './components/IntroScreen';
import { ModelOverviewScreen } from './components/ModelOverviewScreen';
import {
  DealerInquiryModal,
  LanguageModal,
  LCodeModal,
  PrivacyLegalModal,
} from './components/Modals';
import { SummaryScreen } from './components/SummaryScreen';
import {
  createDefaultConfig,
  generateLCode,
  VEHICLE_VARIANTS,
} from './data/lamborghiniCatalog';
import { VehicleConfiguration, VehicleVariant } from './types/configurator';

type AppScreen = 'intro' | 'overview' | 'configurator' | 'summary';

export function App() {
  const [screen, setScreen] = useState<AppScreen>('intro');
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(false);
  const [selectedVariant, setSelectedVariant] = useState<VehicleVariant>(VEHICLE_VARIANTS[3]); // Revuelto

  // Configuration + Full Undo/Redo History Stack (single atomic state)
  const [historyState, setHistoryState] = useState<{
    items: VehicleConfiguration[];
    idx: number;
  }>({
    items: [createDefaultConfig(VEHICLE_VARIANTS[3].id)],
    idx: 0,
  });

  // Jump target when clicking "BEARBEITEN" on Summary page
  const [jumpTarget, setJumpTarget] = useState<{
    area: PrimaryArea;
    path: string[];
  } | null>(null);

  // Global Modals
  const [showInquiry, setShowInquiry] = useState(false);
  const [showLCode, setShowLCode] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [languageCode, setLanguageCode] = useState('de');

  const handleUpdateConfig = useCallback(
    (updater: (prev: VehicleConfiguration) => VehicleConfiguration) => {
      setHistoryState((prev) => {
        const base = prev.items[prev.idx];
        const next = updater(base);
        if (JSON.stringify(base) === JSON.stringify(next)) {
          return prev;
        }
        const sliced = prev.items.slice(0, prev.idx + 1);
        return {
          items: [...sliced, next],
          idx: sliced.length,
        };
      });
    },
    []
  );

  const activeConfig = historyState.items[historyState.idx];

  const canUndo = historyState.idx > 0;
  const canRedo = historyState.idx < historyState.items.length - 1;

  const handleUndo = () => {
    setHistoryState((prev) =>
      prev.idx > 0 ? { ...prev, idx: prev.idx - 1 } : prev
    );
  };

  const handleRedo = () => {
    setHistoryState((prev) =>
      prev.idx < prev.items.length - 1 ? { ...prev, idx: prev.idx + 1 } : prev
    );
  };

  const handleReset = () => {
    const fresh = createDefaultConfig(activeConfig.variantId);
    setHistoryState({ items: [fresh], idx: 0 });
  };

  const handleSelectVariantFromIntro = (variant: VehicleVariant) => {
    setSelectedVariant(variant);
    setScreen('overview');
  };

  const handleStartConfiguration = (initialPaintId: string) => {
    const cfg = {
      ...createDefaultConfig(selectedVariant.id),
      paintId: initialPaintId,
    };
    setHistoryState({ items: [cfg], idx: 0 });
    setScreen('configurator');
  };

  const handleLoadLCodeConfig = (loaded: VehicleConfiguration) => {
    const foundVar =
      VEHICLE_VARIANTS.find((v) => v.id === loaded.variantId) || VEHICLE_VARIANTS[3];
    setSelectedVariant(foundVar);
    setHistoryState({ items: [loaded], idx: 0 });
    setScreen('configurator');
  };

  const currentLCode = generateLCode(activeConfig);

  return (
    <div className="min-h-screen bg-black text-white">
      {screen === 'intro' && (
        <IntroScreen
          onSelectVariant={handleSelectVariantFromIntro}
          onOpenPrivacy={() => setShowPrivacy(true)}
          cookieAccepted={cookieAccepted}
          onAcceptCookies={() => setCookieAccepted(true)}
        />
      )}

      {screen === 'overview' && (
        <ModelOverviewScreen
          variant={selectedVariant}
          onBackToIntro={() => setScreen('intro')}
          onStartConfiguration={handleStartConfiguration}
          onOpenLanguageModal={() => setShowLanguage(true)}
          onOpenLCodeModal={() => setShowLCode(true)}
          onOpenPrivacy={() => setShowPrivacy(true)}
        />
      )}

      {screen === 'configurator' && (
        <ConfiguratorScreen
          config={activeConfig}
          onUpdateConfig={handleUpdateConfig}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onReset={handleReset}
          onOpenSummary={() => setScreen('summary')}
          onOpenInquiry={() => setShowInquiry(true)}
          onSwitchModel={() => setScreen('intro')}
          onOpenLCodeModal={() => setShowLCode(true)}
          onOpenLanguageModal={() => setShowLanguage(true)}
          onOpenPrivacy={() => setShowPrivacy(true)}
          initialJumpTarget={jumpTarget}
          onClearJumpTarget={() => setJumpTarget(null)}
        />
      )}

      {screen === 'summary' && (
        <SummaryScreen
          config={activeConfig}
          onClose={() => setScreen('configurator')}
          onEditSection={(area, path) => {
            setJumpTarget({ area, path });
            setScreen('configurator');
          }}
          onOpenInquiry={() => setShowInquiry(true)}
        />
      )}

      {/* Modals */}
      {showInquiry && (
        <DealerInquiryModal
          config={activeConfig}
          onClose={() => setShowInquiry(false)}
        />
      )}

      {showLCode && (
        <LCodeModal
          currentCode={currentLCode}
          onLoadConfig={handleLoadLCodeConfig}
          onClose={() => setShowLCode(false)}
        />
      )}

      {showLanguage && (
        <LanguageModal
          selectedLang={languageCode}
          onSelectLang={setLanguageCode}
          onClose={() => setShowLanguage(false)}
        />
      )}

      {showPrivacy && <PrivacyLegalModal onClose={() => setShowPrivacy(false)} />}
    </div>
  );
}

export default App;
