import { StyleSheet } from "react-native";

export const getPersonalInfoStyle = (theme) => {
  return StyleSheet.create({
    container: {
      // flex: 1,
      width: "95%",

      marginHorizontal: "auto",
      borderRadius: 16,
      backgroundColor: theme.bgThird,
      alignItems: "center",
      gap: 15,
      paddingTop: 20,
      paddingBottom: 20,
    },
    avatarContainer: {
      position: "relative",
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 100,
      borderWidth: 3,
      borderColor: theme.mainFixed,
      backgroundColor: theme.mainFixed10a,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarTxt: {
      color: theme.mainFixed,
      fontSize: 32,
      fontWeight: 500,
      textAlign: "center",
    },
    avatarPlus: {
      position: "absolute",

      top: 70,
      left: 70,

      backgroundColor: theme.bgMain,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      borderRadius: 100,
      padding: 4,
    },
    title: {
      color: theme.textMain,
      fontSize: 35,
      fontWeight: 700,
    },

    subTitle: {
      color: theme.textSub,
      textAlign: "center",
      paddingVertical: "16",
      paddingHorizontal: "8",
      fontSize: 18,
      fontWeight: 400,
      marginBottom: 30,
    },

    fieldContainer: {
      width: "90%",
      marginVertical: 8,
    },

    label: {
      color: theme.textMain,
      marginBottom: 8,
      marginLeft: 4,
    },

    required: {
      color: theme.mainFixed,
    },

    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      width: "100%",
      height: 50,
      paddingHorizontal: 15,
      backgroundColor: theme.bgInput,
      borderRadius: 16,
    },

    inputWithIcon: {
      flex: 1,
      color: theme.textMain,
      marginLeft: 12,
    },

    input: {
      width: "90%",
      height: 50,
      padding: 15,
      marginVertical: 8,
      backgroundColor: theme.bgInput,
      color: theme.textMain,
      borderWidth: 0,
      borderRadius: 16,
    },

    submitBtn: {
      width: "90%",
      backgroundColor: theme.mainFixed,
      justifyContent: "center",
      alignItems: "center",
      padding: 18,
      borderRadius: 16,
      marginTop: 20,
    },

    submitText: {
      color: theme.white,
      fontSize: 20,
      fontWeight: 500,
    },
    cancelBtn: {
      width: "90%",
      borderWidth: 1,
      borderColor: theme.mainFixed,
      backgroundColor: theme.bgThird,
      justifyContent: "center",
      alignItems: "center",
      padding: 18,
      borderRadius: 16,
      // marginTop: 20,
    },

    cancelText: {
      color: theme.mainFixed,
      fontSize: 20,
      fontWeight: 500,
    },
    linkContainer: {
      marginTop: 20,
      flexDirection: "row",
    },

    linkText: {
      color: theme.textSub,
    },

    link: {
      color: theme.mainFixed,
    },

    dividerLine: {
      height: 1,
      width: "90%",
      backgroundColor: theme.border1,
      marginVertical: 15,
    },

    filterContainer: {
      flexDirection: "row",
      width: "90%",
      justifyContent: "space-between",
    },

    filterBtn: {
      width: "30%",
      backgroundColor: theme.bgThird,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border2,
    },

    filterText: {
      color: theme.textMain,
    },

    activeFilterBtn: {
      width: "30%",
      backgroundColor: theme.mainFixed,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.mainFixed,
    },

    activeFilterText: {
      fontFamily: "Alexandria_600SemiBold",
      color: theme.white,
    },

    todosContainer: {
      marginTop: 10,
    },

    doneTodo: {
      textDecorationLine: "line-through",
    },

    inputError: {
      borderWidth: 1,
      borderColor: theme.Error,
    },

    errorText: {
      color: theme.Error,
      marginTop: 4,
      marginLeft: 4,
    },
  });
};
