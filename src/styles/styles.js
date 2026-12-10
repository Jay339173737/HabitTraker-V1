import { StyleSheet } from "react-native";

// ORIGINAL UI STYLES (preserved from src/app/styles.js).
// Owned by the UI/UX teammate — do not redesign these values.
export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 16, paddingTop: 50 },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#222",
    color: "white",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  buttons: { flexDirection: "row" },
  button: {
    backgroundColor: "#7C5CFF",
    borderRadius: 8,
    padding: 10,
    marginRight: 8,
  },
  buttonText: { color: "white", fontWeight: "bold" },
  card: {
    backgroundColor: "#222",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  cardDone: { backgroundColor: "#1d3b2c" },
  text: { color: "white", fontSize: 16 },
  streak: { color: "gray" },
});

// TEMPORARY PLACEHOLDER STYLES
// Simple styles only for temporary buttons and layout rows.
// Easy for the UI/UX teammate to replace later.
export const placeholderStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  smallButton: {
    backgroundColor: "#333",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: "#5c2222",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  smallButtonText: {
    color: "white",
    fontSize: 13,
    fontWeight: "bold",
  },
  helperText: {
    color: "gray",
    fontSize: 13,
    marginBottom: 6,
  },
  errorText: {
    color: "#ff8a8a",
    fontSize: 13,
    marginTop: 4,
  },
});
