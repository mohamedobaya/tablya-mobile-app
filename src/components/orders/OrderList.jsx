import { View } from "react-native";
import OrderCard from "./OrderCard";

const OrderList = ({ orders }) => {
  return (
    <View>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </View>
  );
};

export default OrderList;
