export const LANGUAGES = [
  { value: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { value: 'en', label: 'English', flag: '🇬🇧' },
  // { value: 'zh', label: '中文 (Chinese)', flag: '🇨🇳' },
  { value: 'es', label: 'Español (Spanish)', flag: '🇪🇸' },
  { value: 'fr', label: 'Français (French)', flag: '🇫🇷' },
  { value: 'de', label: 'Deutsch (German)', flag: '🇩🇪' },
  { value: 'ja', label: '日本語 (Japanese)', flag: '🇯🇵' },
  { value: 'ko', label: '한국어 (Korean)', flag: '🇰🇷' },
  { value: 'it', label: 'Italiano (Italian)', flag: '🇮🇹' },
]

export const SUMMARY_OPTIONS = [
  { value: 'concise', label: 'Tóm tắt ngắn gọn' },
  { value: 'highlights', label: 'Tóm tắt ý chính' },
  { value: 'detailed', label: 'Tóm tắt chi tiết' },
]

export const TEXT_LIMITS = {
  MAX_CHARS: {
    vi: 35000,
    en: 42000,
    zh: 26000,
    default: 35000,
  },
  TOKENS_PER_CHAR: {
    vi: 0.45,
    en: 0.25,
    zh: 0.5,
    default: 0.35,
  },
}

export const VOICES = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'ru', label: 'Русский' },
]
