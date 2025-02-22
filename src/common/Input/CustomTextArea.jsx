import { useRef } from 'react';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import { styled } from '@mui/material/styles';
import { TextField, Box } from '@mui/material';

// Styled Components
const StyledWrapper = styled(Box)({
  position: 'relative',
  width: '100%',
});

const StyledTextArea = styled(TextField)(({ theme }) => ({
  width: '100%',
  '& .MuiOutlinedInput-root': {
    transition: theme.transitions.create(['border-color', 'box-shadow']),
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    }
  },
  // Style cho input container
  '& .MuiInputBase-root': {
    maxHeight: '500px', // Chiều cao tối đa
    overflow: 'auto',   // Thêm scroll khi cần
  },
  // Style cho input area
  '& .MuiInputBase-input': {
    minHeight: '100px',
    lineHeight: '1.5',
    padding: theme.spacing(2),
    // Custom scrollbar
    '&::-webkit-scrollbar': {
      width: '8px',
      height: '8px',
    },
    '&::-webkit-scrollbar-track': {
      background: '#f1f1f1',
      borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb': {
      background: '#888',
      borderRadius: '4px',
      '&:hover': {
        background: '#555',
      },
    },
  },
}));

const TextArea = ({
  name,
  control,
  label,
  placeholder,
  rows = 4,
  disabled,
  error,
  onChange,
  value: propValue,
}) => {
  const textAreaRef = useRef(null);

  const renderTextArea = (field) => {
    const currentValue = field?.value || propValue || '';
    
    const handleChange = (e) => {
      const newValue = e.target.value;
      if (field) field.onChange(newValue);
      onChange?.(newValue);
    };

    return (
      <StyledWrapper>
        <StyledTextArea
          inputRef={textAreaRef}
          multiline
          rows={rows}
          label={label}
          placeholder={placeholder}
          disabled={disabled}
          error={!!error}
          helperText={error}
          value={currentValue}
          onChange={handleChange}
          variant="outlined"
        />
      </StyledWrapper>
    );
  };

  return control ? (
    <Controller
      name={name}
      control={control}
      render={({ field }) => renderTextArea(field)}
    />
  ) : (
    renderTextArea()
  );
};

TextArea.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  rows: PropTypes.number,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  onChange: PropTypes.func,
  value: PropTypes.string,
};

TextArea.defaultProps = {
  label: 'Nhập văn bản',
  placeholder: 'Nhập hoặc dán văn bản vào đây...',
  rows: 4,
  disabled: false,
  control: null,
  error: null,
  onChange: null,
  value: '',
};

export default TextArea;
