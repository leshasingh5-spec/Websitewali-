export type Lang = { key: string; name: string; native: string };

export const LANGUAGES = [
  { key: 'en', name: 'English', native: 'English' },
  { key: 'hi', name: 'Hindi', native: 'हिंदी' },
  { key: 'te', name: 'Telugu', native: 'తెలుగు' },
  { key: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { key: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { key: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { key: 'mr', name: 'Marathi', native: 'मराठी' },
  { key: 'bn', name: 'Bengali', native: 'বাংলা' },
  { key: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { key: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { key: 'ur', name: 'Urdu', native: 'اردو' },
  { key: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { key: 'as', name: 'Assamese', native: 'অসমীয়া' },
  { key: 'fr', name: 'French', native: 'Français' },
  { key: 'de', name: 'German', native: 'Deutsch' },
  { key: 'es', name: 'Spanish', native: 'Español' },
  { key: 'it', name: 'Italian', native: 'Italiano' },
  { key: 'pt', name: 'Portuguese', native: 'Português' },
  { key: 'ko', name: 'Korean', native: '한국어' },
  { key: 'ja', name: 'Japanese', native: '日本語' },
  { key: 'zh', name: 'Chinese', native: '中文' },
  { key: 'ar', name: 'Arabic', native: 'العربية' },
  { key: 'ru', name: 'Russian', native: 'Русский' },
  { key: 'tr', name: 'Turkish', native: 'Türkçe' },
  { key: 'nl', name: 'Dutch', native: 'Nederlands' },
] as const;

export const RTL_LANGS = ['ur', 'ar'];
export const DEFAULT_LANG = 'en';
