import React, { useState, useRef, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Linking,
  ScrollView,
  Platform,
} from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import {
  Headphones,
  MapPin,
  Car,
  Wrench,
  Warning,
  PhoneX,
  Question,
  Siren,
} from "phosphor-react-native";

// WhatsApp support number
const SUPPORT_NUMBER = "201021459497";

const supportIssues = [
  {
    id: "road",
    label: "Road Problem",
    icon: MapPin,
    message: "السلام عليكم، أنا عندي مشكلة في الطريق. الطريق مقفول ومش قادر أوصل للعميل.",
  },
  {
    id: "traffic",
    label: "Heavy Traffic",
    icon: Car,
    message: "السلام عليكم، أنا واقف في زحمة شديدة ومش هقدر أوصل الأوردر في الوقت المحدد.",
  },
  {
    id: "vehicle",
    label: "Vehicle Issue",
    icon: Wrench,
    message: "السلام عليكم، عندي عطل ومحتاج مساعدة.",
  },
  {
    id: "accident",
    label: "Accident",
    icon: Warning,
    message: "السلام عليكم، حصلي حادثة في الطريق ومش قادر أكمل التوصيل.",
  },
  {
    id: "unreachable",
    label: "Customer Unreachable",
    icon: PhoneX,
    message: "السلام عليكم، العميل مش بيرد على التليفون ومش عارف أوصله.",
  },
  {
    id: "other",
    label: "Other Issue",
    icon: Question,
    message: "السلام عليكم، عندي مشكله ومحتاج مساعدة في التوصيل.",
  },
];

const SupportButton = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const theme = useSelector((state) => state.theme.colors);
  const { userData } = useSelector((state) => state.auth);

  // Pulse animation
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, [pulseAnim]);

  const handleIssueClick = async (issue) => {
    // Get user info
    const userName = userData?.user?.user_metadata?.name || userData?.user?.user_metadata?.first_name || "غير متوفر";
    const userPhone = userData?.user?.user_metadata?.phone || userData?.user?.phone || "غير متوفر";

    // Add delivery person info to the message
    const deliveryInfo = `الاسم: ${userName}\nالتليفون: ${userPhone}\n\n`;
    const fullMessage = deliveryInfo + issue.message;
    const encodedMessage = encodeURIComponent(fullMessage);

    // Create WhatsApp URL
    const whatsappURL = `whatsapp://send?phone=${SUPPORT_NUMBER}&text=${encodedMessage}`;
    const webWhatsappURL = `https://wa.me/${SUPPORT_NUMBER}?text=${encodedMessage}`;

    // Close modal first
    setModalVisible(false);

    try {
      // Try to open WhatsApp app
      const canOpen = await Linking.canOpenURL(whatsappURL);
      if (canOpen) {
        await Linking.openURL(whatsappURL);
      } else {
        // Fallback to web WhatsApp
        await Linking.openURL(webWhatsappURL);
      }
    } catch (error) {
      console.error("Error opening WhatsApp:", error);
      // Fallback to web WhatsApp
      await Linking.openURL(webWhatsappURL);
    }
  };

  const styles = getStyles(theme);

  return (
    <>
      {/* Floating Button */}
      <Animated.View
        style={[
          styles.floatingButton,
          {
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.button}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.8}
        >
          <Headphones size={32} color="#FFFFFF" weight="duotone" />
        </TouchableOpacity>
      </Animated.View>

      {/* Issues Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity activeOpacity={1}>
              <View style={styles.modalContent}>
                {/* Header */}
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <Siren size={20} color={theme.error} weight="duotone" />
                    <AppText style={styles.modalTitle}>Report an Issue</AppText>
                  </View>
                  <AppText style={styles.modalSubtitle}>
                    Select the issue you're facing
                  </AppText>
                </View>

                {/* Issues List */}
                <ScrollView
                  style={styles.issuesList}
                  showsVerticalScrollIndicator={false}
                >
                  {supportIssues.map((issue) => {
                    const IconComponent = issue.icon;
                    return (
                      <TouchableOpacity
                        key={issue.id}
                        style={styles.issueItem}
                        onPress={() => handleIssueClick(issue)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.iconContainer}>
                          <IconComponent
                            size={24}
                            color={theme.mainFixed}
                            weight="duotone"
                          />
                        </View>
                        <AppText style={styles.issueLabel}>{issue.label}</AppText>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                {/* Cancel Button */}
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setModalVisible(false)}
                  activeOpacity={0.8}
                >
                  <AppText style={styles.cancelText}>Cancel</AppText>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    floatingButton: {
      position: "absolute",
      bottom: 100,
      right: 20,
      zIndex: 9999,
      elevation: 8,
    },
    button: {
      width: 65,
      height: 65,
      borderRadius: 32.5,
      backgroundColor: theme.mainFixed,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: theme.mainFixed,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.4,
      shadowRadius: 8,
      elevation: 8,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContainer: {
      width: "85%",
      maxWidth: 400,
    },
    modalContent: {
      backgroundColor: theme.bgMain,
      borderRadius: 16,
      overflow: "hidden",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 10,
    },
    modalHeader: {
      padding: 20,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.textMain + "20",
    },
    modalTitleContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 6,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: theme.textMain,
    },
    modalSubtitle: {
      fontSize: 13,
      color: theme.textSub,
    },
    issuesList: {
      maxHeight: 400,
      padding: 12,
    },
    issueItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      marginVertical: 4,
      borderRadius: 12,
      backgroundColor: theme.bgSecondary || theme.bgThird,
      borderWidth: 1,
      borderColor: theme.textMain + "10",
    },
    iconContainer: {
      width: 42,
      height: 42,
      borderRadius: 10,
      backgroundColor: theme.mainFixed + "15",
      justifyContent: "center",
      alignItems: "center",
      marginRight: 14,
    },
    issueLabel: {
      fontSize: 15,
      fontWeight: "600",
      color: theme.textMain,
      flex: 1,
    },
    cancelButton: {
      padding: 16,
      margin: 12,
      borderRadius: 12,
      backgroundColor: theme.error + "15",
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.error + "30",
    },
    cancelText: {
      fontSize: 15,
      fontWeight: "600",
      color: theme.error,
    },
  });

export default SupportButton;
