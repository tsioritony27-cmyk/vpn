import i18n from '../i18n';

describe('i18n configuration', () => {
  beforeEach(() => {
    // Reset to default before each test
    i18n.locale = 'fr';
  });

  it('initializes with French as default locale', () => {
    expect(i18n.locale).toBe('fr');
    expect(i18n.defaultLocale).toBe('fr');
    expect(i18n.enableFallback).toBe(true);
  });

  it('translates existing keys in French', () => {
    expect(i18n.t('dashboard')).toBe('Tableau de bord');
    expect(i18n.t('settings')).toBe('Paramètres');
    expect(i18n.t('vpnConnected')).toBe('VPN Connecté');
  });

  it('translates existing keys in English', () => {
    i18n.locale = 'en';
    expect(i18n.t('dashboard')).toBe('Dashboard');
    expect(i18n.t('settings')).toBe('Settings');
    expect(i18n.t('vpnConnected')).toBe('VPN Connected');
  });

  it('translates existing keys in Malagasy', () => {
    i18n.locale = 'mg';
    expect(i18n.t('dashboard')).toBe('Tabilao');
    expect(i18n.t('settings')).toBe('Fandrindrana');
    expect(i18n.t('vpnConnected')).toBe('VPN Mifandray');
  });

  it('uses fallback language (French) for missing translations in other locales', () => {
    i18n.locale = 'mg';
    
    // 'about' is NOT translated in 'mg', so it should fallback to 'fr' ('À propos')
    expect(i18n.t('about')).toBe('À propos');
    
    // 'trafficAnalysis' is NOT translated in 'mg', should fallback to 'fr'
    expect(i18n.t('trafficAnalysis')).toBe('Analyse du trafic');
  });

  it('returns translation missing string for completely unknown keys', () => {
    expect(i18n.t('unknown_key_that_does_not_exist')).toContain('unknown_key_that_does_not_exist');
  });
});
