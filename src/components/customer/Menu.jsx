import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import DropdownSelector from "../../shared/DropdownSelector";
import { useState } from "react";
import Loading from "../../shared/Loading";

import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
} from "../../../lib/redux/features/cartSlice";
import MenuItem from "./MenuItem";

const Menu = ({ menu, isLoading }) => {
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

  // loading till data is loaded
  if (isLoading) return <Loading visible={isLoading} message={"loading"} />;
  // console.log(menu);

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

  // console.log(menu[0]);
  // displaying menu items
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
      <View style={style.list}>
        {menu.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
};

export default Menu;
