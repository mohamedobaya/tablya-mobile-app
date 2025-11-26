import { View, Text } from "react-native";
import React from "react";

const DeliveryAvalibleSwitch = () => {
  return (
    <View style={styles.switchContainer}>
      <Switch
        value={item.toggleValue}
        onValueChange={item.action}
        trackColor={{
          false: colors.dark.white30a,
          true: colors.dark.mainFixed,
        }}
        thumbColor={item.toggleValue ? colors.dark.white : colors.dark.white70a}
        ios_backgroundColor={colors.dark.white30a}
        style={styles.switch}
      />
    </View>
  );
};

export default DeliveryAvalibleSwitch;
