import { TouchableOpacity } from "react-native";
import AvailableBill from "../../shared/AvailableBill";
import {
  useGetDeliveryByUserIdQuery,
  useUpdateDeliveryAvailabilityMutation,
} from "../../../lib/redux/APIs/deliveryAPI";
import { useGetDeliveryStatsQuery } from "../../../lib/redux/APIs/deliveryOrderAPI";
import { showToast } from "../../shared/feedback/toasters";

const DeliveryAvailableSwitch = ({ id }) => {
  const { data: deliveryData, isLoading } = useGetDeliveryByUserIdQuery(id);
  // const { userData } = useSelector((state) => state.auth);
  //   const id = userData.user.id;
  const { data: deliveryStatsData, isLoading: isFetchingStats } =
    useGetDeliveryStatsQuery(id);
  const [updateDeliveryAvailability, { isLoading: isUpdating }] =
    useUpdateDeliveryAvailabilityMutation();

  if (isLoading || isFetchingStats) return null;

  const handleAvailability = async () => {
    try {
      if (deliveryStatsData.activeDeliveries > 0) {
        showToast(
          "You Have active orders",
          "Finsih or cancel your active orders"
        );
        return;
      }
      // Toggle the availability status
      const newAvailability = !deliveryData?.availability;

      // Call mutation with correct object structure
      await updateDeliveryAvailability({
        userId: id,
        isAvailable: newAvailability,
      }).unwrap();
    } catch (error) {
      console.error("Failed to update availability:", error);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handleAvailability}
      disabled={isUpdating}
    >
      <AvailableBill
        isAvailable={deliveryData?.availability}
        availableTxt="online"
        unavailableTxt="offline"
      />
    </TouchableOpacity>
  );
};

export default DeliveryAvailableSwitch;
