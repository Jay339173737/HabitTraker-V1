// ============================================================================
// FILE: src/components/EmptyState.js
// UI FLOW (Centered inside a dashed rounded box when a list has 0 items):
//   [1] Icon circle  -> Purple icon inside a dark circle
//   [2] Title        -> Bold short empty message (e.g. "No habits yet")
//   [3] Message      -> Grey helper text telling the user what to do next
//   [4] Action btn   -> Optional purple button (e.g. "Browse Presets", "Go Back")
// ============================================================================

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
      {/* [1] Circular icon container */}
      <View style={ph.emptyIconCircle}>
        <Ionicons name={icon} size={26} color={colors.accentLight} />
      </View>

      {/* [2] Optional title */}
      {title ? <Text style={ph.emptyTitle}>{title}</Text> : null}

      {/* [3] Helper message */}
      <Text style={ph.emptyText}>{message}</Text>

      {/* [4] Optional CTA button */}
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
