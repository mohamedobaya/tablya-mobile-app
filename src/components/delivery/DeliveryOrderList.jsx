import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { useGetOrdersForDeliveryCityQuery } from "../../../lib/redux/APIs/deliveryOrderAPI";
import Loading from "../../shared/Loading";
import DeliveryOrderCard from "./DeliveryOrderCard";
import { MapPinAreaIcon } from "phosphor-react-native";
import { View } from "react-native";
import AppText from "../../shared/AppText";

const DeliveryOrderList = ({ filter }) => {
  const theme = useSelector((state) => state.theme.colors);
  const { userData } = useSelector((state) => state.auth);
  const id = userData.user.id;
  const deliveryPersonCity = userData.user.user_metadata.city;
  // console.log(userData.user.user_metadata);

  const { data: orders, isLoading } = useGetOrdersForDeliveryCityQuery(id);

  if (isLoading) return <Loading visible={isLoading} isSolid={false} />;
  // console.log(orders[2]);
  // const displayedOrderLocation = orders.filter(
  //   (order) => order.city === deliveryPersonCity
  // );
  const displayedOrder = orders.filter((order) => order.status === filter);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >
      {displayedOrder.length === 0 ? (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginVertical: 50,
          }}
        >
          <MapPinAreaIcon weight="duotone" color={theme.mainFixed} size={100} />
          {filter !== "delivered" ? (
            <AppText style={{ color: theme.textMain, fontSize: 18 }}>
              No {getStatus(filter)} orders in your area
            </AppText>
          ) : (
            <AppText style={{ color: theme.textMain, fontSize: 18 }}>
              Start accepting orders now !
            </AppText>
          )}
        </View>
      ) : (
        displayedOrder.map((order) => (
          <DeliveryOrderCard key={order.id} order={order} />
        ))
      )}
    </ScrollView>
  );
};

const getStatus = (status) => {
  switch (status) {
    case "delivered":
      return "completed";
    case "out_for_delivery":
      return "active";
    case "ready_for_pickup":
      return "new";
    default:
      return "new";
  }
};

export default DeliveryOrderList;
