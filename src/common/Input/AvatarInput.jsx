import { useRef } from 'react';
import { Controller } from 'react-hook-form';
import Avatar from '@mui/material/Avatar';

import PropTypes from 'prop-types';
import ImageIcon from '../../icons/ImageIcon';

function AvatarInput({
  label,
  name,
  control,
  rules,
  required = false,
  containerClassName,
  button,
  imgClass = 'h-[136px] w-[136px]',
  avatarClassName = '',
  placeholder = '288x288 px.',
}) {
  const avatarRef = useRef(null);

  const handleOnClick = () => {
    if (avatarRef.current) {
      avatarRef.current.click();
    }
  };

  const handleFile = (files) => {
    if (files && files.length > 0) {
      const avatarFile = files[0];
      if (avatarFile.type.startsWith('image/')) {
        const previewUrl = URL.createObjectURL(avatarFile);
        return {
          file: avatarFile,
          preview: previewUrl,
        };
      }
    }
    return null;
  };

  return (
    <div className={containerClassName}>
      <Controller
        name={name}
        control={control}
        rules={{
          required: {
            value: required,
            message: `${label} không được để trống`,
          },
          ...rules,
        }}
        render={({ field: { value, onChange } }) => {
          return (
            <div className="relative">
              <div className="mb-[10px] text-[#232D3A] font-[600]">
                {label} {required && <span className="text-[#E21D12]">*</span>}
              </div>
              <input
                ref={avatarRef}
                type="file"
                onChange={(e) => {
                  onChange(handleFile(e?.target?.files ?? undefined));
                }}
                accept="image/*"
                className="hidden"
              />
              {button ?? (
                <div
                  className={`group relative w-[147px] h-[147px] overflow-hidden cursor-pointer p-[10px] ${imgClass}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    onChange(handleFile(e.dataTransfer.files));
                  }}
                  onClick={handleOnClick}
                >
                  {value?.preview ? (
                    <Avatar
                      src={value.preview}
                      alt="Employee Avatar"
                      className={`w-[136px] h-[136px] object-cover rounded-full ${avatarClassName}`}
                    />
                  ) : (
                    <div
                      className={`w-[136px] h-[136px] bg-red-500 rounded-full border-[1px] border-dashed border-black flex items-center justify-center text-[#91969C] text-center ${avatarClassName}`}
                    >
                      <div className="items-center justify-center">
                        <ImageIcon className="w-[48px] h-[48px]" />
                        <div className="text-center text-[12px] font-normal">
                          {placeholder} <br /> (PNG/JPEG)
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        }}
      />
    </div>
  );
}

AvatarInput.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  rules: PropTypes.object,
  required: PropTypes.bool,
  containerClassName: PropTypes.string,
  button: PropTypes.node,
  imgClass: PropTypes.string,
  avatarClassName: PropTypes.string,
  placeholder: PropTypes.string,
  permissionKey: PropTypes.string,
};

export default AvatarInput;
