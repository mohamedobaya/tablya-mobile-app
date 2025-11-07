import { ScrollView } from "react-native";
import CookerCard from "./CookerCard";

const CookerList = ({ cookers }) => {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >
      {cookers.map((cooker) => (
        <CookerCard key={cooker.user_id} cooker={cooker} />
      ))}
    </ScrollView>
  );
};

export default CookerList;
