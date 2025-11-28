import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { useGetOrdersForDeliveryCityQuery } from "../../../lib/redux/APIs/deliveryOrderAPI";
import Loading from "../../shared/Loading";
import DeliveryOrderCard from "./DeliveryOrderCard";

const DeliveryOrderList = () => {
  const { userData } = useSelector((state) => state.auth);
  const id = userData.user.id;
  const { data: orders, isLoading } = useGetOrdersForDeliveryCityQuery(id);

  if (isLoading) return <Loading visible={isLoading} isSolid={false} />;
  console.log(orders[2]);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >
      {orders.map((order) => (
        <DeliveryOrderCard key={order.id} order={order} />
      ))}
    </ScrollView>
  );
};

export default DeliveryOrderList;
