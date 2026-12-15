import { Text, View } from "react-native";
import { placeholderStyles as ph } from "../styles/styles";

function ScreenHeader({ eyebrow, title, subtitle }) {
  return (
    <View style={ph.screenHeader}>
      {eyebrow ? <Text style={ph.eyebrow}>{eyebrow}</Text> : null}
      <Text style={ph.screenTitle}>{title}</Text>
      {subtitle ? <Text style={ph.screenSubtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export default ScreenHeader;
