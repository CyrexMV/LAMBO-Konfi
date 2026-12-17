import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  generateLCode,
  GERMAN_DEALERS,
  LANGUAGES,
  loadConfigByLCode,
  PAINT_OPTIONS,
  VEHICLE_VARIANTS,
} from '../data/lamborghiniCatalog';
import { VehicleConfiguration } from '../types/configurator';
import { VehicleStage } from './VehicleStage';

/* ==================== 1. HÄNDLER-ANFRAGEFORMULAR (Matches final_step_63.png!) ==================== */
export const DealerInquiryModal: React.FC<{
  config: VehicleConfiguration;
  onClose: () => void;
}> = ({ config, onClose }) => {
  const variant = VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];
  const paint = PAINT_OPTIONS.find((p) => p.id === config.paintId) || PAINT_OPTIONS[0];
  const lCode = generateLCode(config);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [salutation, setSalutation] = useState<'Herr' | 'Frau'>('Herr');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [prefix, setPrefix] = useState('+49');
  const [phone, setPhone] = useState('');
  const [language, setLanguage] = useState('Deutsch');
  const [dealer, setDealer] = useState(GERMAN_DEALERS[0]);
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Bitte füllen Sie alle mit * gekennzeichneten Pflichtfelder aus.');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyConsent) {
      setError('Bitte bestätigen Sie die Datenschutzerklärung, um Ihre Anfrage abzusenden.');
      return;
    }
    setError(null);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white text-[#181818] overflow-y-auto">
      <div className="max-w-3xl mx-auto px-5 sm:px-10 py-8">
        {/* Top-Right SCHLIESSEN X */}
        <div className="flex justify-end mb-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-lambo-cnd font-extrabold uppercase tracking-wider text-black hover:text-[#997300]"
          >
            <span>SCHLIESSEN</span>
            <X className="w-5 h-5" />
          </button>
        </div>

        <h1 className="font-lambo-cnd font-extrabold text-4xl sm:text-5xl tracking-tight text-[#181818] mb-6">
          Anfrageformular
        </h1>

        {/* Dark Selected Vehicle Summary Banner with 360°-Draggable Thumbnail! */}
        <div className="bg-[#181818] text-white p-4 sm:p-5 flex items-center gap-4 sm:gap-6 mb-8 border border-[#313131]">
          <div className="w-36 h-24 bg-black shrink-0 overflow-hidden border border-white/15">
            <VehicleStage
              config={config}
              cameraMode="exterior-360"
              showHud={false}
              compact={false}
              resolution={{ width: 640, height: 480 }}
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-lambo-cnd font-extrabold uppercase tracking-wider text-[#ffc000]">
              AUSGEWÄHLTES FAHRZEUG (360° ZIEHEN ZUM DREHEN)
            </div>
            <div className="text-xs sm:text-sm font-medium text-white mt-1 truncate">
              {variant.year} Lamborghini {variant.shortTabName} | {paint.name} | {lCode}
            </div>
          </div>
        </div>

        {step !== 3 && (
          /* 2-Step Progress Bar: 01 INFORMATIONEN — 02 PRIVACY */
          <div className="mb-8">
            <div className="flex items-center max-w-xs">
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs font-bold ${
                  step === 1
                    ? 'bg-black text-white'
                    : 'bg-[#181818] text-[#ffc000]'
                }`}
              >
                01
              </div>
              <div className="flex-1 h-px bg-[#969696]" />
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs font-bold border ${
                  step === 2
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-[#969696] border-[#cccccc]'
                }`}
              >
                02
              </div>
            </div>
            <div className="flex items-center justify-between max-w-xs mt-2 text-[11px] font-bold uppercase tracking-wider">
              <span className={step === 1 ? 'text-black' : 'text-[#777777]'}>INFORMATIONEN</span>
              <span className={step === 2 ? 'text-black' : 'text-[#969696]'}>PRIVACY</span>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-5 p-3.5 bg-[#fde8e9] border-l-4 border-[#e62d37] text-xs font-semibold text-[#a1161d]">
            {error}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-4">
            {/* Herr / Frau Radio */}
            <div className="flex items-center gap-6 py-1">
              {(['Herr', 'Frau'] as const).map((sal) => (
                <label key={sal} className="inline-flex items-center gap-2.5 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="salutation"
                    checked={salutation === sal}
                    onChange={() => setSalutation(sal)}
                    className="w-4 h-4 accent-black"
                  />
                  <span className="font-medium">{sal}</span>
                </label>
              ))}
            </div>

            {/* Vorname* | Nachname* */}
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Vorname *"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-[#f2f2f2] px-4 py-3.5 text-sm text-black placeholder-[#666666] focus:outline-none focus:ring-1 focus:ring-black"
              />
              <input
                type="text"
                placeholder="Nachname *"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-[#f2f2f2] px-4 py-3.5 text-sm text-black placeholder-[#666666] focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Email* | Prefix +49 | Phone */}
            <div className="grid sm:grid-cols-12 gap-4">
              <input
                type="email"
                placeholder="Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="sm:col-span-6 w-full bg-[#f2f2f2] px-4 py-3.5 text-sm text-black placeholder-[#666666] focus:outline-none focus:ring-1 focus:ring-black"
              />
              <div className="sm:col-span-3 bg-[#f2f2f2] px-3 py-2 flex flex-col justify-center">
                <span className="text-[10px] text-[#666666]">Prefix</span>
                <select
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="bg-transparent text-sm font-semibold focus:outline-none"
                >
                  <option value="+49">🇩🇪 +49</option>
                  <option value="+43">🇦🇹 +43</option>
                  <option value="+41">🇨🇭 +41</option>
                  <option value="+39">🇮🇹 +39</option>
                </select>
              </div>
              <input
                type="tel"
                placeholder="Telefon"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="sm:col-span-3 w-full bg-[#f2f2f2] px-4 py-3.5 text-sm text-black placeholder-[#666666] focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Sprache* */}
            <div className="bg-[#f2f2f2] px-4 py-2.5">
              <label className="block text-[10px] text-[#666666]">Sprache *</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-black focus:outline-none mt-0.5"
              >
                <option value="Deutsch">Deutsch</option>
                <option value="English">English</option>
                <option value="Italiano">Italiano</option>
              </select>
            </div>

            {/* Händler* */}
            <div className="bg-[#f2f2f2] px-4 py-2.5">
              <label className="block text-[10px] text-[#666666]">Händler *</label>
              <select
                value={dealer}
                onChange={(e) => setDealer(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-black focus:outline-none mt-0.5"
              >
                {GERMAN_DEALERS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Nachricht (0/500) */}
            <div>
              <textarea
                rows={4}
                maxLength={500}
                placeholder="Nachricht"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#e4e4e4] p-4 text-sm text-black placeholder-[#555555] focus:outline-none focus:ring-1 focus:ring-black resize-none"
              />
              <div className="text-right text-[11px] text-[#666666] mt-1">
                {message.length}/500
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-10 py-3.5 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-sm transition-colors"
              >
                WEITER
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <p className="text-xs leading-relaxed text-[#444444]">
              Vor dem Absenden Ihrer unverbindlichen Beratungsanfrage an{' '}
              <strong className="text-black">{dealer}</strong> lesen Sie bitte die
              Datenschutzhinweise von Automobili Lamborghini S.p.A.
            </p>

            <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-[#222222]">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-black shrink-0"
              />
              <span>
                <strong>Datenschutzerklärung *</strong> — Ich bestätige, die Datenschutzrichtlinie
                gelesen zu haben, und stimme der Weiterleitung meiner Konfiguration ({lCode}) an den
                ausgewählten autorisierten Lamborghini-Vertragspartner zu.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-[#222222]">
              <input
                type="checkbox"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-black shrink-0"
              />
              <span>
                Ich möchte exklusive Einladungen und Neuigkeiten von Automobili Lamborghini S.p.A.
                erhalten (optional).
              </span>
            </label>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-8 py-3.5 border border-black text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
              >
                ZURÜCK
              </button>
              <button
                type="submit"
                className="px-10 py-3.5 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-sm"
              >
                ANFRAGE ABSENDEN
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="py-10 text-center space-y-4 border border-[#e0e0e0] bg-[#fafafa] p-8">
            <CheckCircle2 className="w-12 h-12 text-[#37d200] mx-auto" />
            <h2 className="font-lambo-cnd font-extrabold uppercase text-2xl text-black">
              Vielen Dank für Ihre Anfrage, {salutation} {lastName}!
            </h2>
            <p className="text-sm text-[#444444] max-w-lg mx-auto">
              Ihre persönliche Konfiguration für den{' '}
              <strong>Lamborghini {variant.shortTabName}</strong> mit dem L-Code{' '}
              <strong className="font-mono bg-black text-[#ffc000] px-2 py-0.5">{lCode}</strong>{' '}
              wurde erfolgreich an <strong>{dealer}</strong> übermittelt.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-10 py-3.5 bg-black text-white hover:bg-[#222222] font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
              >
                ZURÜCK ZUM KONFIGURATOR
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== 2. L-CODE LADEN MODAL ==================== */
export const LCodeModal: React.FC<{
  currentCode: string;
  onLoadConfig: (cfg: VehicleConfiguration) => void;
  onClose: () => void;
}> = ({ currentCode, onLoadConfig, onClose }) => {
  const [inputCode, setInputCode] = useState('');
  const [notFound, setNotFound] = useState(false);

  const handleLoad = (e: React.FormEvent) => {
    e.preventDefault();
    const loaded = loadConfigByLCode(inputCode);
    if (loaded) {
      setNotFound(false);
      onLoadConfig(loaded);
      onClose();
    } else {
      setNotFound(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-[#181818] border border-[#313131] p-6 sm:p-8 text-white relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#969696] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-lambo-cnd font-extrabold uppercase tracking-wider text-xl mb-1">
          L-Code — Konfiguration laden
        </h2>
        <p className="text-xs text-[#ababab] mb-5">
          Haben Sie bereits einen Lamborghini-Konfigurationscode? Geben Sie Ihren 6-stelligen
          L-Code ein (z. B. <code className="text-[#ffc000]">ALZCTT</code> oder{' '}
          <code className="text-[#ffc000]">SV1055</code> oder Ihren aktuellen Code{' '}
          <code className="text-white">{currentCode}</code>).
        </p>

        <form onSubmit={handleLoad} className="space-y-4">
          <input
            type="text"
            value={inputCode}
            onChange={(e) => {
              setInputCode(e.target.value.toUpperCase());
              setNotFound(false);
            }}
            placeholder="KONFIGURATIONSCODE EINGEBEN (Z.B. ALZCTT)"
            maxLength={8}
            className="w-full bg-black border border-[#494949] focus:border-[#ffc000] px-4 py-3.5 text-sm font-mono uppercase tracking-widest text-white focus:outline-none"
          />

          {notFound && (
            <p className="text-xs text-[#e62d37]">
              Keine Konfiguration unter diesem L-Code gefunden. Prüfen Sie Ihre Eingabe oder
              probieren Sie <strong>ALZCTT</strong> bzw. <strong>SV1055</strong>.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="py-3 border border-[#494949] hover:border-white text-white font-lambo-cnd font-bold uppercase tracking-wider text-xs"
            >
              ABBRECHEN
            </button>
            <button
              type="submit"
              className="py-3 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
            >
              KONFIGURATION LADEN
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ==================== 3. SPRACHE ÄNDERN MODAL (Matches step_14.png!) ==================== */
export const LanguageModal: React.FC<{
  selectedLang: string;
  onSelectLang: (code: string) => void;
  onClose: () => void;
}> = ({ selectedLang, onSelectLang, onClose }) => {
  const [draft, setDraft] = useState(selectedLang);

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center">
      <div className="w-full sm:max-w-xl bg-[#dcdcdc]/95 text-[#181818] p-6 sm:p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-[#181818] text-white flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 className="text-xl font-bold text-[#181818]">Sprache ändern</h2>
        <p className="text-xs text-[#494949] mb-4">
          Wählen Sie die Sprache und Verkaufsregion für den Konfigurator
        </p>

        <div className="divide-y divide-[#bcbcbc] max-h-[340px] overflow-y-auto mb-5">
          {LANGUAGES.map((l) => {
            const active = draft === l.code;
            return (
              <button
                key={l.code}
                type="button"
                onClick={() => setDraft(l.code)}
                className="w-full py-3 px-1 flex items-center justify-between text-left hover:bg-black/5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{l.flag}</span>
                  <span className="text-sm font-medium text-[#181818]">
                    {l.label} ({l.native})
                  </span>
                </div>
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    active ? 'border-[#181818]' : 'border-[#666666]'
                  }`}
                >
                  {active && <span className="w-2 h-2 rounded-full bg-[#181818]" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="py-3 border border-[#181818] text-[#181818] font-lambo-cnd font-extrabold uppercase tracking-wider text-xs hover:bg-black/5"
          >
            ABBRECHEN
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectLang(draft);
              onClose();
            }}
            className="py-3 bg-[#7c7c7c] hover:bg-[#181818] text-white font-lambo-cnd font-extrabold uppercase tracking-wider text-xs transition-colors"
          >
            BESTÄTIGEN
          </button>
        </div>
      </div>
    </div>
  );
};

/* ==================== 4. PRIVACY & LEGAL MODAL ==================== */
export const PrivacyLegalModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
    <div className="w-full max-w-2xl bg-[#181818] border border-[#313131] p-6 sm:p-8 text-white relative">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-[#969696] hover:text-white"
      >
        <X className="w-5 h-5" />
      </button>
      <h2 className="font-lambo-cnd font-extrabold uppercase tracking-wider text-xl text-[#ffc000] mb-3">
        PRIVACY &amp; LEGAL — RECHTLICHE HINWEISE
      </h2>
      <div className="space-y-3 text-xs leading-relaxed text-[#dcdcdc] max-h-[60vh] overflow-y-auto pr-2">
        <p>
          Die in diesem Fahrzeugkonfigurator dargestellten Abbildungen, Farbtöne, Materialien und
          Ausstattungsoptionen dienen ausschließlich der unverbindlichen Veranschaulichung. Aufgrund
          von Bildschirmdarstellungen können Lackierungen (Shiny / Matt) sowie Leder- und
          Corsa-Tex-Farbtöne von den tatsächlichen Materialien abweichen.
        </p>
        <p>
          Alle angegebenen Verbrauchs- und Emissionswerte wurden nach dem gesetzlich vorgeschriebenen
          WLTP-Messverfahren ermittelt. Für eine verbindliche Spezifikation und Verfügbarkeit (insb.
          Ad Personam Sonderanfertigungen) wenden Sie sich bitte an Ihren autorisierten
          Lamborghini-Händler.
        </p>
      </div>
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-8 py-3 bg-[#ffc000] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
        >
          VERSTANDEN
        </button>
      </div>
    </div>
  </div>
);
