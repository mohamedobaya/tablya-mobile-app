import { View, TextInput, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { useState } from "react";
import { EyeIcon, EyeSlashIcon, PencilSimpleIcon } from "phosphor-react-native";
import AppText from "../../shared/AppText";
import { getFormStyle } from "../../../assets/styles/formStyle";
import { Controller } from "react-hook-form";

const FormInput = ({
  label,
  name,
  control,
  error,
  icon: Icon,
  required = false,
  placeholder,
  secureTextEntry = false,
  showEditIcon = false,
  onEditPress,
  editable = true, // 👈 1. New prop, defaults to true
  ...textInputProps
}) => {
  const theme = useSelector((state) => state.theme.colors);
  const themeMode = useSelector((state) => state.theme.mode);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const formStyle = getFormStyle(theme);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={formStyle.fieldContainer}>
      <AppText style={formStyle.label}>
        {label} {required && <AppText style={formStyle.required}>*</AppText>}
      </AppText>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <View
            // 👈 2. Apply visual styles to container when uneditable
            style={[
              formStyle.inputContainer,
              !editable && {
                backgroundColor: theme.bgInput, // Example dimming
                borderColor: "transparent", // Optional: remove border
                opacity: 0.7,
              },
            ]}
          >
            {/* Left Icon */}
            {Icon && (
              <Icon
                size={20}
                // 👈 3. Grey out icon if uneditable
                color={!editable ? theme.textSub : theme.textSub}
                weight="fill"
              />
            )}

            {/* Text Input */}
            <TextInput
              style={[
                formStyle.inputWithIcon,
                // 👈 4. Change text color to sub-text color if uneditable
                !editable && { color: theme.textSub },
              ]}
              placeholder={placeholder}
              placeholderTextColor={theme.textSub}
              keyboardAppearance={themeMode === "dark" ? "dark" : "light"}
              secureTextEntry={secureTextEntry && !isPasswordVisible}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              editable={editable} // 👈 5. Pass the prop to RN TextInput
              selectTextOnFocus={editable} // Prevent highlighting if uneditable
              {...textInputProps}
            />

            {/* Right Icon Logic */}
            {secureTextEntry ? (
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={{ padding: 4 }}
                disabled={!editable} // Optional: disable eye toggle if input is disabled
              >
                {isPasswordVisible ? (
                  <EyeIcon size={20} color={theme.textSub} weight="fill" />
                ) : (
                  <EyeSlashIcon size={20} color={theme.textSub} weight="fill" />
                )}
              </TouchableOpacity>
            ) : (
              showEditIcon && (
                <TouchableOpacity
                  onPress={onEditPress}
                  disabled={!onEditPress}
                  style={{ padding: 4 }}
                >
                  {/* Note: The edit icon usually REMAINS clickable even if the field is uneditable, 
                      allowing the user to toggle the editable state from parent. */}
                  <PencilSimpleIcon
                    size={20}
                    color={theme.textSub} // Highlight the edit icon
                    weight="fill"
                  />
                </TouchableOpacity>
              )
            )}
          </View>
        )}
      />

      {error && <AppText style={formStyle.errorText}>{error.message}</AppText>}
    </View>
  );
};

export default FormInput;
