import { View, TextInput, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "phosphor-react-native"; // or your icon library
import AppText from "../../shared/AppText";
import { getFormStyle } from "../../../assets/styles/formStyle";

const FormInput = ({
  label,
  icon: Icon,
  required = false,
  placeholder,
  secureTextEntry = false, // Add this prop
  ...textInputProps // Other TextInput props
}) => {
  // Get theme from Redux
  const theme = useSelector((state) => state.theme.colors);
  const themeMode = useSelector((state) => state.theme.mode);

  // Password visibility state
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Get styles with theme object
  const formStyle = getFormStyle(theme);

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={formStyle.fieldContainer}>
      <AppText style={formStyle.label}>
        {label} {required && <AppText style={formStyle.required}>*</AppText>}
      </AppText>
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
          {...textInputProps}
        />

        {/* Password Visibility Toggle */}
        {secureTextEntry && (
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
        )}
      </View>
    </View>
  );
};

export default FormInput;
