import { TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import DropdownSelector from "../../shared/DropdownSelector";
import { useState } from "react";

const Menu = ({ menu }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getMenuStyle(theme);

  // categories test and logic
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Breakfast", value: "breakfast" },
    { label: "Lunch", value: "lunch" },
    { label: "Dinner", value: "dinner" },
    { label: "Desserts", value: "desserts" },
    { label: "Beverages", value: "beverages" },
  ];

  // --------------------------------------------------- //
  // Check if menu is undefined, null, or empty array
  if (!menu || menu.length === 0) {
    return (
      <View style={style.container}>
        <AppText style={{ color: theme.textMain }}>
          No Menu Items Available
        </AppText>
      </View>
    );
  }

  return (
    <View style={style.container}>
      <View style={style.header}>
        <AppText style={style.title}>Menu</AppText>
        <DropdownSelector
          categories={categoryOptions}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </View>
      <View>
        {menu.map((item) => (
          <View key={item.id} style={style.itemCard}>
            <AppText style={style.itemTitle}>{item.title}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Menu;
