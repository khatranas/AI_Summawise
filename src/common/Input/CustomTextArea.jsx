import { Box, TextField } from '@mui/material'
import { styled } from '@mui/material/styles'
import PropTypes from 'prop-types'
import { useRef } from 'react'
import { Controller } from 'react-hook-form'

// Styled Components
const StyledWrapper = styled(Box)({
  position: 'relative',
  width: '100%',
})

const StyledTextArea = styled(TextField)(({ theme }) => ({
  width: '100%',

  '& .MuiOutlinedInput-root': {
    transition: theme.transitions.create(['border-color', 'box-shadow']),
    borderRadius: theme.shape.borderRadius * 2,

    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },

    '&.Mui-focused fieldset': {
      borderColor: '#7C3AED',
      borderWidth: 2,
      boxShadow: `0 0 0 2px rgba(124, 58, 237, 0.3)`,
    },
  },

  '& .MuiInputBase-root': {
    maxHeight: '500px',
    overflow: 'auto',
  },

  '& .MuiInputBase-input': {
    minHeight: '100px',
    lineHeight: '1.5',
    padding: theme.spacing(2),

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
}))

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
  const textAreaRef = useRef(null)

  const renderTextArea = (field) => {
    const currentValue = field?.value || propValue || ''

    const handleChange = (e) => {
      const newValue = e.target.value
      if (field) field.onChange(newValue)
      onChange?.(newValue)
    }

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
    )
  }

  return control ? (
    <Controller
      name={name}
      control={control}
      render={({ field }) => renderTextArea(field)}
    />
  ) : (
    renderTextArea()
  )
}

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
}

TextArea.defaultProps = {
  label: 'Nhập văn bản',
  placeholder: 'Nhập hoặc dán văn bản vào đây...',
  rows: 4,
  disabled: false,
  control: null,
  error: null,
  onChange: null,
  value: '',
}

export default TextArea
