import { View, Text, TextInput } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import { getFormStyle } from "../../assets/styles/formStyle";
import AppText from "./AppText";

const AppInput = ({
  label = null,
  placeholder,
  value,
  iconWeight = "fill",
  isOptional = false,
  icon: Icon,
  onChange,
}) => {
  const theme = useSelector((state) => state.theme.colors);
  const themeMode = useSelector((state) => state.theme.mode);
  const formStyle = getFormStyle(theme);

  return (
    <View style={[formStyle.fieldContainer, { width: "100%" }]}>
      {!!label && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginVertical: 10,
            gap: 6,
          }}
        >
          <AppText
            style={{
              fontWeight: 500,
              fontSize: 18,
              //   marginVertical: 10,
              color: theme.textMain,
            }}
          >
            {label}
          </AppText>
          {isOptional && (
            <AppText
              style={{
                fontWeight: 300,
                fontSize: 12,
                color: theme.textMain,
                alignSelf: "flex-end",
              }}
            >
              (optional)
            </AppText>
          )}
        </View>
      )}
      <View style={formStyle.inputContainer}>
        {Icon && <Icon size={20} color={theme.textSub} weight={iconWeight} />}
        <TextInput
          style={formStyle.inputWithIcon}
          placeholder={placeholder}
          placeholderTextColor={theme.textSub}
          keyboardAppearance={themeMode === "dark" ? "dark" : "light"}
          onChangeText={onChange}
          value={value}
        />
      </View>
    </View>
  );
};

export default AppInput;
