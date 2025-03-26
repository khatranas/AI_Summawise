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
  const PRIMARY_COLOR = '#0E7490' // Màu chính
  const PRIMARY_DARK = '#06B6D4' // Hover màu chính
  const DANGER_COLOR = '#EF4444'
  const DANGER_DARK = '#DC2626'
  const SECONDARY_COLOR = '#E0F2F1' // Nhẹ nhàng hơn (tông xanh biển nhạt)
  const SECONDARY_DARK = '#B2DFDB' // Hover cho secondary
  const TEXT_COLOR_PRIMARY = '#FFFFFF'
  const TEXT_COLOR_SECONDARY = '#0E7490'

  // Define color styles based on option
  const colorStyles = {
    primary: {
      backgroundColor: PRIMARY_COLOR,
      color: TEXT_COLOR_PRIMARY,
      '&:hover': {
        backgroundColor: PRIMARY_DARK,
      },
    },
    secondary: {
      backgroundColor: SECONDARY_COLOR,
      color: TEXT_COLOR_SECONDARY,
      '&:hover': {
        backgroundColor: SECONDARY_DARK,
      },
    },
    tertiary: {
      backgroundColor: 'transparent',
      color: PRIMARY_COLOR,
      border: `1px solid ${PRIMARY_COLOR}`,
      '&:hover': {
        backgroundColor: '#F0FDFA', // xanh nhạt
      },
    },
    danger: {
      backgroundColor: DANGER_COLOR,
      color: TEXT_COLOR_PRIMARY,
      '&:hover': {
        backgroundColor: DANGER_DARK,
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
        boxShadow: `0 4px 14px rgba(14, 116, 144, 0.4)`, // đổ bóng theo primaryColor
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
