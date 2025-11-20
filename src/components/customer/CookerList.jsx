import { ScrollView, View } from "react-native";
import CookerCard from "./CookerCard";
import AppInput from "../../shared/AppInput";
import { MagnifyingGlassIcon } from "phosphor-react-native";
import { useState } from "react";

const CookerList = ({ cookers = [], isSearchable = false }) => {
  const [searchValue, setSearchValue] = useState("");

  const filteredCookers = cookers.filter((cooker) => {
    if (!searchValue.trim()) return true;

    const searchLower = searchValue.toLowerCase();
    const kitchenName = cooker.kitchen_name?.toLowerCase() || "";
    const userName = cooker.users?.name?.toLowerCase() || "";

    return (
      kitchenName.startsWith(searchLower) || userName.startsWith(searchLower)
    );
  });

  return (
    <>
      {isSearchable && (
        <View style={{ width: "95%", alignSelf: "center" }}>
          <AppInput
            icon={MagnifyingGlassIcon}
            iconWeight="bold"
            placeholder={"Search for dishes or cookers"}
            onChange={setSearchValue}
          />
        </View>
      )}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        {filteredCookers.map((cooker) => (
          <CookerCard key={cooker.user_id} cooker={cooker} />
        ))}
      </ScrollView>
    </>
  );
};

export default CookerList;
