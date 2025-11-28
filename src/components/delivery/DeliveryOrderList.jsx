import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { useGetOrdersForDeliveryCityQuery } from "../../../lib/redux/APIs/deliveryOrderAPI";
import Loading from "../../shared/Loading";
import DeliveryOrderCard from "./DeliveryOrderCard";

const DeliveryOrderList = ({ filter }) => {
  const { userData } = useSelector((state) => state.auth);
  const id = userData.user.id;
  const { data: orders, isLoading } = useGetOrdersForDeliveryCityQuery(id);

  if (isLoading) return <Loading visible={isLoading} isSolid={false} />;
  console.log(orders[2]);

  const displayedOrder = orders.filter((order) => order.status === filter);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >
      {displayedOrder.map((order) => (
        <DeliveryOrderCard key={order.id} order={order} />
      ))}
    </ScrollView>
  );
};

export default DeliveryOrderList;
