import { TouchableOpacity } from "react-native";
import AvailableBill from "../../shared/AvailableBill";
import {
  useGetDeliveryByUserIdQuery,
  useUpdateDeliveryAvailabilityMutation,
} from "../../../lib/redux/APIs/deliveryAPI";

const DeliveryAvailableSwitch = ({ id }) => {
  const { data: deliveryData, isLoading } = useGetDeliveryByUserIdQuery(id);
  const [updateDeliveryAvailability, { isLoading: isUpdating }] =
    useUpdateDeliveryAvailabilityMutation();

  if (isLoading) return null;

  console.log(deliveryData);

  const handleAvailability = async () => {
    try {
      // Toggle the availability status
      const newAvailability = !deliveryData?.availability;

      // Call mutation with correct object structure
      await updateDeliveryAvailability({
        userId: id,
        isAvailable: newAvailability,
      }).unwrap();

      console.log(`Availability updated to: ${newAvailability}`);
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
