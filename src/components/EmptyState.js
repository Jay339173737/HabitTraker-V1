import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function EmptyState({
  icon = "sparkles-outline",
  title,
  message,
  actionLabel,
  onAction,
}) {
  return (
    <View style={ph.emptyBox}>
      <View style={ph.emptyIconCircle}>
        <Ionicons name={icon} size={26} color={colors.accentLight} />
      </View>
      {title ? <Text style={ph.emptyTitle}>{title}</Text> : null}
      <Text style={ph.emptyText}>{message}</Text>
      {actionLabel && onAction ? (
        <TouchableOpacity
          style={[
            ph.addBtn,
            { marginTop: 14, paddingHorizontal: 18, paddingVertical: 10 },
          ]}
          onPress={onAction}
        >
          <Text style={ph.addBtnText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export default EmptyState;
