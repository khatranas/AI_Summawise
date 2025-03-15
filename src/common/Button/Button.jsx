import { LoadingButton } from '@mui/lab'
import PropTypes from 'prop-types'

const ButtonMUI = ({
  option = 'primary',
  size = 'medium',
  children,
  isLoading = false,
  className = '',
  ...props
}) => {
  // Base color
  const PRIMARY_COLOR = '#7C3AED'
  const DANGER_COLOR = '#EF4444'
  const SECONDARY_COLOR = '#E0E7FF'
  const TEXT_COLOR_PRIMARY = '#FFFFFF'
  const TEXT_COLOR_SECONDARY = '#7C3AED'

  // Define color styles based on option
  const colorStyles = {
    primary: {
      backgroundColor: PRIMARY_COLOR,
      color: TEXT_COLOR_PRIMARY,
      '&:hover': {
        backgroundColor: '#6D28D9', // darker shade on hover
      },
    },
    secondary: {
      backgroundColor: SECONDARY_COLOR,
      color: TEXT_COLOR_SECONDARY,
      '&:hover': {
        backgroundColor: '#C7D2FE', // lighter on hover
      },
    },
    tertiary: {
      backgroundColor: 'transparent',
      color: PRIMARY_COLOR,
      border: `1px solid ${PRIMARY_COLOR}`,
      '&:hover': {
        backgroundColor: '#F5F3FF',
      },
    },
    danger: {
      backgroundColor: DANGER_COLOR,
      color: TEXT_COLOR_PRIMARY,
      '&:hover': {
        backgroundColor: '#DC2626', // darker red on hover
      },
    },
  }

  // Size padding
  const sizePadding = {
    small: '6px 12px',
    medium: '10px 20px',
    large: '14px 28px',
  }

  return (
    <LoadingButton
      className={`${className}`}
      sx={{
        ...colorStyles[option],
        padding: sizePadding[size],
        borderRadius: '9999px', // fully rounded (pill shape)
        textTransform: 'none',
        fontWeight: 600,
        boxShadow: '0 4px 14px rgba(124, 58, 237, 0.4)',
        transition: 'all 0.3s ease',
        '&.Mui-disabled': {
          backgroundColor: '#E5E7EB',
          color: '#9CA3AF',
          boxShadow: 'none',
        },
      }}
      {...props}
      loading={isLoading}
    >
      {children}
    </LoadingButton>
  )
}

ButtonMUI.propTypes = {
  option: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'danger']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  children: PropTypes.node,
  isLoading: PropTypes.bool,
  className: PropTypes.string,
}

ButtonMUI.defaultProps = {
  option: 'primary',
  size: 'medium',
  isLoading: false,
  className: '',
}

export default ButtonMUI
