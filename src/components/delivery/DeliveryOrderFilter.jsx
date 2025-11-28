import { View, StyleSheet, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";

const DeliveryOrderFilter = ({ filter, setFilter }) => {
  //   const [filter, setFilter] = useState("active");
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  return (
    <View style={style.actionsContianer}>
      <TouchableOpacity
        style={[
          style.actionBtn,
          filter === "out_for_delivery" && style.actionBtnActive,
        ]}
        activeOpacity={0.7}
        onPress={() => setFilter("out_for_delivery")}
      >
        <AppText
          style={[
            style.actionTxt,
            filter === "out_for_delivery" && style.actionTxtActive,
          ]}
        >
          Active
        </AppText>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          style.actionBtn,
          filter === "ready_for_pickup" && style.actionBtnActive,
        ]}
        activeOpacity={0.7}
        onPress={() => setFilter("ready_for_pickup")}
      >
        <AppText
          style={[
            style.actionTxt,
            filter === "ready_for_pickup" && style.actionTxtActive,
          ]}
        >
          New
        </AppText>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          style.actionBtn,
          filter === "delivered" && style.actionBtnActive,
        ]}
        activeOpacity={0.7}
        onPress={() => setFilter("delivered")}
      >
        <AppText
          style={[
            style.actionTxt,
            filter === "delivered" && style.actionTxtActive,
          ]}
        >
          Completed
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    actionsContianer: {
      backgroundColor: theme.bgInput,
      borderRadius: 10,
      padding: 4,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 10,
    },
    actionBtn: {
      //   backgroundColor: theme.bgThird,
      borderRadius: 5,
      padding: 8,
    },
    actionBtnActive: {
      backgroundColor: theme.bgThird,
    },
    actionTxt: {
      fontSize: 10,
      padding: 1,
      color: theme.textSub,
    },
    actionTxtActive: {
      fontSize: 10,
      padding: 1,
      color: theme.textMain,
    },
  });
};

export default DeliveryOrderFilter;
