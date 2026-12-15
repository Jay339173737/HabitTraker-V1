import { StyleSheet, Text, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function ProgressRing({
  size = 96,
  stroke = 8,
  percentage = 0,
  trackColor = colors.cardAlt,
  progressColor = colors.accent,
}) {
  const safePct = Math.max(0, Math.min(100, Number(percentage) || 0));
  const half = size / 2;
  const innerSize = size - stroke;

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
