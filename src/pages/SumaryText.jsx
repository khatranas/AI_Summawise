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
    Paper,
    CardContent
} from '@mui/material';
import ReactTypingEffect from 'react-typing-effect';
import { axiosApi } from '../network/api/api';
import TextArea from '../common/Input/CustomTextArea';
import { FileText, Upload, XCircle } from 'lucide-react';

const LANGUAGES = [
    { value: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
    { value: 'en', label: 'English', flag: '🇬🇧' },
    // { value: 'zh', label: '中文 (Chinese)', flag: '🇨🇳' },
    { value: 'es', label: 'Español (Spanish)', flag: '🇪🇸' },
    { value: 'fr', label: 'Français (French)', flag: '🇫🇷' },
    { value: 'de', label: 'Deutsch (German)', flag: '🇩🇪' },
    { value: 'ja', label: '日本語 (Japanese)', flag: '🇯🇵' },
    { value: 'ko', label: '한국어 (Korean)', flag: '🇰🇷' },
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
    const [fileName, setFileName] = useState("");
    const [fileContent, setFileContent] = useState("");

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
        const textToSummarize = data.content || fileContent;
        if (!textToSummarize?.trim()) {
            toast.error('Vui lòng nhập văn bản hoặc tải tệp lên!');
            return;
        }
        if (textStats.isOverLimit) {
            toast.error(`Văn bản vượt quá giới hạn ${textStats.maxChars.toLocaleString()} ký tự!`);
            return;
        }
        setIsLoading(true);
        setSummary('')
        setShowInstructions(false);

        try {
            const response = await axiosApi.summarizeText({
                text: textToSummarize,
                language: data.language
            });
            if (response.success && response.data) {
                setSummary(response.data);
                toast.success('Tóm tắt thành công!');
            } else {
                setSummary('Không có kết quả tóm tắt.');
            }
        } catch (error) {
            console.error('Lỗi:', error);
            toast.error('Đã xảy ra lỗi khi tóm tắt văn bản!');
        } finally {
            setIsLoading(false);
        }
    }, [fileContent, textStats]);

    const handleClearSummary = () => {
        setSummary('');
        setShowInstructions(true);
        setFileName('');
        setFileContent('')
    }

    const summaryWordCount = useMemo(() => {
        return summary ? (summary.match(/[^\s\d\p{P}]+/gu) || []).length : 0;
    }, [summary]);

    const textWordCount = useMemo(() => {
        return fileContent ? (fileContent.match(/[^\s\d\p{P}]+/gu) || []).length : 0;
    }, [fileContent]);

    // Kiểm tra loại file hợp lệ
    const allowedDocs = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    const allowedImages = ["image/png", "image/jpeg", "image/jpg"];

    // Hàm tạo FormData
    const createFormData = (file, fieldName) => {
        const formData = new FormData();
        formData.append(fieldName, file);
        formData.append("filename", file.name);
        return formData;
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const isDoc = allowedDocs.includes(file.type);
        const isImage = allowedImages.includes(file.type);
        if (!isDoc && !isImage) {
            toast.warning("Chỉ chấp nhận file PDF, DOC hoặc hình ảnh (PNG, JPG)");
            return;
        }
        setFileName(file.name);
        try {
            const formData = createFormData(file, isDoc ? "file" : "image");
            const response = isDoc
                ? await axiosApi.uploadFileText(formData)
                : await axiosApi.uploadImgText(formData);

            if (response?.success) {
                setFileContent(response.text || "");
                toast.success(`Tải ${isDoc ? "file" : "hình ảnh"} lên thành công!`);
            } else {
                setFileContent(response.text || "");
                toast.warning("Không thể trích xuất văn bản từ file.");
            }
        } catch (error) {
            setFileContent("");
            console.error("Lỗi tải file:", error);
            toast.error("Không thể tải file. Vui lòng thử lại!");
        }
    };

    return (
        <Box className="min-h-screen bg-gray-100 p-20">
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
                            <div className="flex justify-between items-center w-full mb-4 text-primaryColor">
                                <div className="font-serif font-semibold">Văn bản nguồn</div>
                                <span className="text-sm font-semibold">
                                    {`${textWordCount || textStats.wordCount.toLocaleString()} từ`}
                                </span>
                            </div>
                            <CardContent>
                                <label
                                    htmlFor="dropzone-file"
                                    className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                                >
                                    <div className="flex flex-col items-center justify-center p-5">
                                        <Upload className="w-5 h-5 text-gray-500" />
                                        <p className="text-sm text-gray-500">
                                            <span className="font-semibold">Nhấn để tải lên</span> hoặc kéo và thả
                                        </p>
                                        <p className="text-xs text-gray-500">Tập tin PDF, DOC hoặc hình ảnh (PNG, JPG, JPEG)</p>
                                    </div>
                                    <input
                                        id="dropzone-file"
                                        type="file"
                                        className="hidden"
                                        onChange={handleFileUpload}
                                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                    />
                                </label>
                                {fileName && (
                                    <div className="mt-2 flex justify-between items-center text-sm text-gray-500 border border-gray-300 rounded-md p-2 w-full">
                                        <div className="flex items-center">
                                            <FileText className="inline mr-2" size={16} />
                                            <span className="truncate max-w-xs">{fileName}</span>
                                        </div>
                                        <button
                                            onClick={() => { setFileName(''); setFileContent('') }}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <XCircle size={18} />
                                        </button>
                                    </div>
                                )}
                            </CardContent>
                            <div className='px-4'>
                                <Controller
                                    name="content"
                                    control={control}
                                    render={({ field }) => (
                                        <TextArea
                                            {...field}
                                            value={content || fileContent}
                                            label="Văn bản cần tóm tắt"
                                            placeholder="Import file/ nhập văn bản vào đây..."
                                            maxLength={textStats.maxChars}
                                            disabled={isLoading}
                                            language={selectedLanguage}
                                            error={textStats.isOverLimit ? `Văn bản vượt quá ${textStats.maxChars.toLocaleString()} ký tự` : null}
                                        />
                                    )}
                                />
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
                                                            style: { maxHeight: 150 }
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
                                        // disabled={!content || !fileContent}
                                        startIcon={isLoading ? <CircularProgress size={20} /> : null}
                                        sx={{ whiteSpace: 'nowrap', flexShrink: 0, minWidth: 130, maxHeight: 55 }}
                                    >
                                        {isLoading ? 'Đang xử lý...' : 'TÓM TẮT'}
                                    </Button>
                                </Box>
                            </div>
                        </Box>
                        <Box className="border-l pl-6">
                            {showInstructions ? (
                                <Box className="text-primaryColor mt-10">
                                    <Typography variant="body4" paragraph>
                                        1. Nhập dữ liệu vào ô bên trái
                                    </Typography>
                                    <Typography variant="body4" paragraph>
                                        2. Chọn tùy chọn tóm tắt phù hợp
                                    </Typography>
                                    <Typography variant="body4">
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
        </Box >
    );
}
