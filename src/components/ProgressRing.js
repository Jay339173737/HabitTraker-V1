// ============================================================================
// FILE: src/components/ProgressRing.js
// UI FLOW:
//   - Renders 3 visual layers stacked on top of each other:
//       1. Grey circular track (full 360°)
//       2. Right half clip (colored arc for 0–50% and first half of 50–100%)
//       3. Left half clip (colored arc for 50–100%)
//       4. Centered text showing "XX%" and "DONE"
//   - Visual fill angle changes smoothly based on `percentage` prop.
// ============================================================================

import { StyleSheet, Text, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function ProgressRing({
  size = 96,
  stroke = 8,
  percentage = 0,
  trackColor = colors.cardAlt,
  progressColor = colors.accent,
}) {
  // Clamp percentage to 0–100 so visual ring never draws past full circle
  const safePct = Math.max(0, Math.min(100, Number(percentage) || 0));
  const half = size / 2;
  const innerSize = size - stroke;

  // Rotation math for the two half-circle masks
  const rightRotation = safePct <= 50 ? -225 + safePct * 3.6 : -45;
  const leftRotation = safePct <= 50 ? -45 : -45 + (safePct - 50) * 3.6;

  const circleBase = {
    position: "absolute",
    width: innerSize,
    height: innerSize,
    borderRadius: innerSize / 2,
    borderWidth: stroke,
    borderColor: "transparent",
    borderTopColor: progressColor,
    borderRightColor: progressColor,
  };

  return (
    <View style={[ph.ringContainer, { width: size, height: size }]}>
      {/* Layer 1: Background track circle */}
      <View
        style={[
          styles.track,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            borderWidth: stroke,
            borderColor: trackColor,
          },
        ]}
      />

      {/* Layer 2: Right side clipped colored arc */}
      <View
        style={[styles.halfClip, { width: half, height: size, left: half }]}
      >
        <View
          style={[
            circleBase,
            {
              left: -half,
              top: 0,
              transform: [{ rotate: `${rightRotation}deg` }],
            },
          ]}
        />
      </View>

      {/* Layer 3: Left side clipped colored arc */}
      <View style={[styles.halfClip, { width: half, height: size, left: 0 }]}>
        <View
          style={[
            circleBase,
            {
              left: 0,
              top: 0,
              transform: [{ rotate: `${leftRotation}deg` }],
            },
          ]}
        />
      </View>

      {/* Layer 4: Centered percentage label on top of the ring */}
      <View style={ph.ringCenter}>
        <Text style={ph.ringPercent}>{safePct}%</Text>
        <Text style={ph.ringSub}>DONE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { position: "absolute" },
  halfClip: { position: "absolute", top: 0, overflow: "hidden" },
});

export default ProgressRing;
