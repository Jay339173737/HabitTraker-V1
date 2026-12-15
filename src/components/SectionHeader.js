// ============================================================================
// FILE: src/components/SectionHeader.js
// UI FLOW (Horizontal row dividing sections on a screen):
//   [Left]  -> Section title + optional round count badge
//   [Right] -> Optional purple action link (e.g. "Presets ->", "Manage ->")
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function SectionHeader({
  title,
  count,
  actionLabel,
  onAction,
  actionIcon = "arrow-forward",
}) {
  return (
    <View style={ph.sectionHeader}>
      {/* [Left] Title + count badge */}
      <View style={ph.sectionTitleRow}>
        <Text style={ph.sectionTitle}>{title}</Text>

        {/* Only show the badge if a number was passed (0 is valid) */}
        {typeof count === "number" ? (
          <View style={ph.sectionBadge}>
            <Text style={ph.sectionBadgeText}>{count}</Text>
          </View>
        ) : null}
      </View>

      {/* [Right] Action link + arrow icon, only if both label and handler exist */}
      {actionLabel && onAction ? (
        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center" }}
          onPress={onAction}
          activeOpacity={0.7}
        >
          <Text style={ph.sectionAction}>{actionLabel}</Text>
          <Ionicons
            name={actionIcon}
            size={14}
            color={colors.accentLight}
            style={{ marginLeft: 3 }}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export default SectionHeader;
