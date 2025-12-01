import { View } from "react-native";
import { useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import DropdownSelector from "../../shared/DropdownSelector";
import { useState } from "react";
import Loading from "../../shared/Loading";
import MenuItem from "./MenuItem";
import {
  BowlFoodIcon,
  BowlSteamIcon,
  CookingPotIcon,
} from "phosphor-react-native";

const Menu = ({ menu, isLoading, isAvailable }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getMenuStyle(theme);

  // categories test and logic
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categoryOptions = [
    { label: "all categories", value: "all" },
    { label: "main dishes", value: "main dishes" },
    { label: "drinks", value: "drinks" },
    { label: "desserts", value: "desserts" },
  ];
  // --------------------------------------------------- //

  // loading till data is loaded
  if (isLoading) return <Loading visible={isLoading} message={"loading"} />;
  // console.log(menu);

  // Check if menu is undefined, null, or empty array
  if (!menu || menu.length === 0) {
    return (
      <View
        style={[
          style.container,
          { alignItems: "center", paddingVertical: 50, gap: 20 },
        ]}
      >
        <BowlSteamIcon color={theme.mainFixed} weight="duotone" size={70} />
        <AppText
          style={{
            color: theme.textMain,
            textTransform: "capitalize",
            fontSize: 20,
          }}
        >
          No Menu Items available !
        </AppText>
      </View>
    );
  }

  const filteredMenu = menu.filter((item) => {
    if (selectedCategory === "all") return true;
    return item.category?.toLowerCase() === selectedCategory.toLowerCase();
  });

  const mainDishes = menu.filter(
    (item) => item.category?.toLowerCase() === "main dishes"
  );
  const drinks = menu.filter(
    (item) => item.category?.toLowerCase() === "drinks"
  );
  const desserts = menu.filter(
    (item) => item.category?.toLowerCase() === "desserts"
  );
  // console.log(mainDishes);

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
        {selectedCategory === "all" && filteredMenu.length !== 0 ? (
          <View>
            {mainDishes.length !== 0 && (
              <View style={{ marginBottom: 10 }}>
                <AppText style={style.subTitle}>Main Dishes</AppText>
                {mainDishes.map((item) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    isAvailable={isAvailable}
                  />
                ))}
              </View>
            )}
            {drinks.length !== 0 && (
              <View style={{ marginBottom: 10 }}>
                <AppText style={style.subTitle}>Drinks</AppText>
                {drinks.map((item) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    isAvailable={isAvailable}
                  />
                ))}
              </View>
            )}
            {desserts.length !== 0 && (
              <View style={{ marginBottom: 10 }}>
                <AppText style={style.subTitle}>Desserts</AppText>
                {desserts.map((item) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    isAvailable={isAvailable}
                  />
                ))}
              </View>
            )}
          </View>
        ) : filteredMenu.length !== 0 ? (
          filteredMenu.map((item) => (
            <MenuItem key={item.id} item={item} isAvailable={isAvailable} />
          ))
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 50, gap: 20 }}>
            <BowlSteamIcon color={theme.mainFixed} weight="duotone" size={50} />
            <AppText
              style={{ textTransform: "capitalize", color: theme.textMain }}
            >
              No {selectedCategory} available !
            </AppText>
          </View>
        )}
      </View>
    </View>
  );
};

export default Menu;
