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
  showEditIcon = false, // 👈 new boolean prop
  onEditPress, // 👈 optional callback when edit icon is pressed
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
          <View style={formStyle.inputContainer}>
            {/* Left Icon */}
            {Icon && <Icon size={20} color={theme.textSub} weight="fill" />}

            {/* Text Input */}
            <TextInput
              style={formStyle.inputWithIcon}
              placeholder={placeholder}
              placeholderTextColor={theme.textSub}
              keyboardAppearance={themeMode === "dark" ? "dark" : "light"}
              secureTextEntry={secureTextEntry && !isPasswordVisible}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              {...textInputProps}
            />

            {/* Right Icon Logic */}
            {secureTextEntry ? (
              //  Password visibility toggle
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={{ padding: 4 }}
              >
                {isPasswordVisible ? (
                  <EyeIcon size={20} color={theme.textSub} weight="fill" />
                ) : (
                  <EyeSlashIcon size={20} color={theme.textSub} weight="fill" />
                )}
              </TouchableOpacity>
            ) : (
              //  Edit icon if enabled
              showEditIcon && (
                <TouchableOpacity
                  onPress={onEditPress}
                  disabled={!onEditPress}
                  style={{ padding: 4 }}
                >
                  <PencilSimpleIcon
                    size={20}
                    color={theme.textSub}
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
