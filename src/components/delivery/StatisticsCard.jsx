import { View, Text, StyleSheet } from "react-native";
import React from "react";
import AppText from "../../shared/AppText";
import Divider from "../../shared/Divider";
import { useSelector } from "react-redux";

const StatisticsCard = ({
  title,
  accentColor,
  badgeColor,
  value,
  icon: Icon,
}) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme, accentColor, badgeColor);
  return (
    <View style={style.card}>
      <AppText style={style.title}>{title}</AppText>
      <Divider />
      <View style={style.content}>
        <AppText style={style.value}>{value}</AppText>
        <View style={style.badge}>
          <Icon color={accentColor} weight="fill" size={36} />
        </View>
      </View>
    </View>
  );
};
const getStyle = (theme, accentColor, badgeColor) => {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.bgThird,
      padding: 16,
      borderRadius: 16,
      marginVertical: 10,
    },
    title: {
      fontWeight: 400,
      fontSize: 16,
      color: accentColor,
      textTransform: "capitalize",
    },
    content: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    value: {
      fontWeight: 600,
      fontSize: 36,
      color: theme.textMain,
    },
    badge: {
      backgroundColor: badgeColor,

      padding: 12,
      borderRadius: 16,
    },
  });
};

export default StatisticsCard;
