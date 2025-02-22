import { useState, useCallback, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Paper
} from '@mui/material';
import ReactTypingEffect from 'react-typing-effect';
import { axiosApi } from '../network/api/api';
import TextArea from '../common/Input/CustomTextArea';

const LANGUAGES = [
    { value: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
    { value: 'en', label: 'English', flag: '🇬🇧' },
    { value: 'zh', label: '中文 (Chinese)', flag: '🇨🇳' },
    { value: 'es', label: 'Español (Spanish)', flag: '🇪🇸' },
    { value: 'fr', label: 'Français (French)', flag: '🇫🇷' },
    { value: 'de', label: 'Deutsch (German)', flag: '🇩🇪' },
    { value: 'ja', label: '日本語 (Japanese)', flag: '🇯🇵' },
    { value: 'ko', label: '한국어 (Korean)', flag: '🇰🇷' },
    // { value: 'ru', label: 'Русский (Russian)', flag: '🇷🇺' },
    { value: 'it', label: 'Italiano (Italian)', flag: '🇮🇹' },
];

const SUMMARY_OPTIONS = [
    { value: 'concise', label: 'Tóm tắt ngắn gọn', description: 'Tóm tắt ngắn gọn, súc tích nhất có thể' },
    { value: 'highlights', label: 'Tóm tắt ý chính', description: 'Trích xuất các điểm chính quan trọng' },
    { value: 'detailed', label: 'Tóm tắt chi tiết', description: 'Tóm tắt chi tiết, đầy đủ thông tin' }
];

const TEXT_LIMITS = {
    MAX_CHARS: {
        vi: 35000,
        en: 42000,
        zh: 26000,
        default: 35000
    },
    TOKENS_PER_CHAR: {
        vi: 0.45,
        en: 0.25,
        zh: 0.5,
        default: 0.35
    }
};

export default function TextSummarizer() {
    const [summary, setSummary] = useState('');
    const [showInstructions, setShowInstructions] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const { control, handleSubmit, watch } = useForm({
        defaultValues: {
            content: '',
            language: 'vi',
            summaryOption: 'concise'
        }
    });

    const content = watch('content');
    const selectedLanguage = watch('language');

    const textStats = useMemo(() => {
        const maxChars = TEXT_LIMITS.MAX_CHARS[selectedLanguage] || TEXT_LIMITS.MAX_CHARS.default;
        const tokensPerChar = TEXT_LIMITS.TOKENS_PER_CHAR[selectedLanguage] || TEXT_LIMITS.TOKENS_PER_CHAR.default;
        const charCount = content?.length || 0;
        const wordCount = content?.trim().split(/\s+/).filter(Boolean).length || 0;
        const estimatedTokens = Math.ceil(charCount * tokensPerChar);

        return {
            charCount,
            wordCount,
            estimatedTokens,
            maxChars,
            isOverLimit: charCount > maxChars
        };
    }, [content, selectedLanguage]);

    const handleSummarize = useCallback(async (data) => {
        if (!data.content?.trim()) {
            toast.error('Vui lòng nhập văn bản để tóm tắt!');
            return;
        }

        if (textStats.isOverLimit) {
            toast.error(`Văn bản vượt quá giới hạn ${textStats.maxChars.toLocaleString()} ký tự!`);
            return;
        }

        setIsLoading(true);
        setSummary('');
        setShowInstructions(false);

        try {
            const response = await axiosApi.summarizeText({
                text: data.content,
                language: data.language,
                option: data.summaryOption
            });

            if (response.success && response.data) {
                setSummary(response.data);
                toast.success('Tóm tắt thành công!');
            } else {
                setSummary('Không có kết quả tóm tắt.');
                toast.warning('Không nhận được kết quả tóm tắt.');
            }
        } catch (error) {
            console.error('Lỗi:', error);
            toast.error('Đã xảy ra lỗi khi tóm tắt văn bản!');
            setSummary('');
        } finally {
            setIsLoading(false);
        }
    }, [textStats.isOverLimit, textStats.maxChars]);

    const handleClearSummary = useCallback(() => {
        setSummary('');
        setShowInstructions(true);
    }, []);

    const summaryWordCount = useMemo(() => {
        return summary ? summary.trim().split(/\s+/).filter(Boolean).length : 0;
    }, [summary]);

    return (
        <Box className="min-h-screen bg-gray-100 p-8">
            <Paper elevation={3} className="max-w-6xl mx-auto p-8">
                <Typography variant="h4" align="center" gutterBottom>
                    Công cụ tóm tắt văn bản bằng AI
                </Typography>

                <Typography variant="body1" align="center" color="textSecondary" paragraph>
                    Công cụ giúp bạn cô đọng, tổng hợp ý chính của bài viết một cách hiệu quả.
                </Typography>

                <form onSubmit={handleSubmit(handleSummarize)}>
                    <Box className="grid grid-cols-1 md:grid-cols-[65%_35%] gap-6 mt-6">
                        <Box>
                            <Controller
                                name="content"
                                control={control}
                                render={({ field }) => (
                                    <TextArea
                                        {...field}
                                        label="Nhập văn bản cần tóm tắt"
                                        placeholder="Copy và dán văn bản vào đây..."
                                        maxLength={textStats.maxChars}
                                        disabled={isLoading}
                                        language={selectedLanguage}
                                        error={textStats.isOverLimit ? `Văn bản vượt quá ${textStats.maxChars.toLocaleString()} ký tự` : null}
                                    />
                                )}
                            />

                            <Box className="mt-2 mb-4">
                                <Typography variant="caption" color="textSecondary">
                                    {`${textStats.charCount.toLocaleString()}/${textStats.maxChars.toLocaleString()} ký tự • ${textStats.wordCount.toLocaleString()} từ • ~${textStats.estimatedTokens.toLocaleString()} tokens`}
                                </Typography>
                            </Box>

                            <Box className="flex justify-between mt-4 gap-4">
                                <Controller
                                    name="language"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth>
                                            <InputLabel>Ngôn ngữ</InputLabel>
                                            <Select
                                                {...field}
                                                label="Ngôn ngữ"
                                                disabled={isLoading}
                                                MenuProps={{
                                                    PaperProps: {
                                                        style: { maxHeight: 300 }
                                                    }
                                                }}
                                            >
                                                {LANGUAGES.map((lang) => (
                                                    <MenuItem
                                                        key={lang.value}
                                                        value={lang.value}
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 1
                                                        }}
                                                    >
                                                        <span>{lang.flag}</span>
                                                        <span>{lang.label}</span>
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    )}
                                />

                                <Controller
                                    name="summaryOption"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth>
                                            <InputLabel>Kiểu tóm tắt</InputLabel>
                                            <Select
                                                {...field}
                                                label="Kiểu tóm tắt"
                                                disabled={isLoading}
                                            >
                                                {SUMMARY_OPTIONS.map(option => (
                                                    <MenuItem
                                                        key={option.value}
                                                        value={option.value}
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between'
                                                        }}
                                                    >
                                                        <span>{option.label}</span>
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                            {field.value && (
                                                <Typography
                                                    variant="caption"
                                                    color="textSecondary"
                                                    sx={{ mt: 1 }}
                                                >
                                                    {SUMMARY_OPTIONS.find(opt => opt.value === field.value)?.description}
                                                </Typography>
                                            )}
                                        </FormControl>
                                    )}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={!content?.trim() || isLoading || textStats.isOverLimit}
                                    startIcon={isLoading ? <CircularProgress size={20} /> : null}
                                >
                                    {isLoading ? 'Đang xử lý...' : 'Tóm Tắt'}
                                </Button>
                            </Box>
                        </Box>

                        <Box className="border-l pl-6">
                            {showInstructions ? (
                                <Box className="text-gray-600">
                                    <Typography variant="body2" paragraph>
                                        1. Nhập dữ liệu vào ô bên trái
                                    </Typography>
                                    <Typography variant="body2" paragraph>
                                        2. Chọn tùy chọn tóm tắt phù hợp
                                    </Typography>
                                    <Typography variant="body2">
                                        3. Bấm nút <strong>Tóm Tắt</strong> và đợi kết quả
                                    </Typography>
                                </Box>
                            ) : (
                                    <Box>
                                    <Box className="flex justify-between items-center mb-2">
                                        <Typography variant="subtitle2">
                                            Kết quả tóm tắt ({summaryWordCount} từ)
                                        </Typography>
                                        <Button
                                            onClick={handleClearSummary}
                                            color="error"
                                            size="small"
                                        >
                                            Xóa
                                        </Button>
                                    </Box>

                                    <Paper elevation={1} className="p-4">
                                        {summary && (
                                            <ReactTypingEffect
                                                text={[summary]}
                                                speed={5}
                                                eraseDelay={1000000}
                                                typingDelay={500}
                                            />
                                        )}
                                    </Paper>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
}
