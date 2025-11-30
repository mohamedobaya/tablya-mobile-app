import { SafeAreaView } from "react-native-safe-area-context";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import Navbar from "../../layouts/Navbar";
import CustomBackBtn from "../../shared/buttons/CustomBackBtn";
import { useRoute } from "@react-navigation/native";
import { MapPinIcon } from "phosphor-react-native";
import WebView from "react-native-webview";
import { View } from "react-native";
import AppText from "../../shared/AppText";
import { formatDate, formatTime } from "../../../lib/helper/timeConvert";
import DeliveryOrderBadge from "../../components/delivery/DeliveryOrderBadge";

const DeliveryMapScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const { params } = useRoute();
  const { order } = params;
  const { address, longitude, latitude } = order;

  // FIX IS HERE: Use the correct Google Maps URL format
  const url = `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

  console.log("Deliver MAP", address, longitude, latitude, order);

  const googleMapHtml = `
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body, html, #map-container { margin: 0; padding: 0; height: 100%; }
        iframe { width: 100%; height: 100%; border: none; }
      </style>
    </head>
    <body>
      <div id="map-container">
        <iframe 
          src="${url}" 
          allowfullscreen 
          loading="lazy">
        </iframe>
      </div>
    </body>
  </html>
`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <CustomBackBtn text="Order In Map" icon={MapPinIcon} />
        {/* The ScrollView might interfere with the WebView's height calculation if it's not absolutely necessary */}
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={style.card}>
            <DeliveryOrderCardHeader
              style={style}
              order={order}
              theme={theme}
            />
            <WebView
              originWhitelist={["*"]}
              source={{ html: googleMapHtml }}
              style={style.webView}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    card: {
      alignSelf: "center",
      width: "95%",
      backgroundColor: theme.bgThird,
      padding: 16,
      borderRadius: 16,
    },

    webView: {
      flex: 1,
      height: 400,
      borderRadius: 14,
    },
    headingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 20,
    },
    headingItem: {
      fontWeight: 400,
      fontSize: 14,
      color: theme.textSub,
    },
    timeDetails: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    orderContainer: {
      backgroundColor: theme.bgFourth,
      padding: 16,
      borderRadius: 16,
    },
    orderTitle: {
      fontWeight: 600,
      fontSize: 18,
      color: theme.textMain,
      marginBottom: 10,
    },
    orderItem: {
      color: theme.textSub,
      fontWeight: 400,
      fontSize: 16,
      marginVertical: 5,
      marginLeft: 10,
    },
  });
};
const DeliveryOrderCardHeader = ({ style, order, theme }) => {
  return (
    <View style={style.headingContainer}>
      <View style={{ gap: 5 }}>
        <AppText style={[style.headingItem, { fontWeight: 700 }]}>
          #ORD-{order.id.split("-")[0].toUpperCase()}
        </AppText>
        <View style={style.timeDetails}>
          <AppText style={style.headingItem}>
            {formatDate(order.created_at)}
          </AppText>
          <AppText
            style={[
              style.headingItem,
              { color: theme.mainFixed, fontWeight: 700 },
            ]}
          >
            {formatTime(order.created_at)}
          </AppText>
        </View>
        {/* <View style={{ marginVertical: 10 }}>
          <AppText style={[style.headingItem, { fontWeight: 600 }]}>
            <AppText style={{ color: theme.mainFixed }}>Customer </AppText>
            {order.customer.name}
          </AppText>
        </View> */}
      </View>
      <DeliveryOrderBadge status={order.status} />
    </View>
  );
};

export default DeliveryMapScreen;
