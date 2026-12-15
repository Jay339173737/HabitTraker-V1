// ============================================================================
// FILE: src/components/ScreenHeader.js
// UI FLOW (Top-to-bottom header used on every tab screen):
//   [1] Eyebrow   -> Small uppercase purple label above the title
//   [2] Title     -> Large bold white screen name
//   [3] Subtitle  -> Muted grey description or current date
// ============================================================================

import { Text, View } from "react-native";
import { placeholderStyles as ph } from "../styles/styles";

function ScreenHeader({ eyebrow, title, subtitle }) {
  return (
    <View style={ph.screenHeader}>
      {/* [1] Optional eyebrow text */}
      {eyebrow ? <Text style={ph.eyebrow}>{eyebrow}</Text> : null}

      {/* [2] Main screen title (always required) */}
      <Text style={ph.screenTitle}>{title}</Text>

      {/* [3] Optional subtitle below title */}
      {subtitle ? <Text style={ph.screenSubtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export default ScreenHeader;
