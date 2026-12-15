import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import EmptyState from "../../components/EmptyState";
import ScreenHeader from "../../components/ScreenHeader";
import { useHabits } from "../../data/HabitContext";
import { colors, placeholderStyles as ph } from "../../styles/styles";

function formatTimestamp(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function NotesScreen() {
  const { notes, addNote, editNote, deleteNote } = useHabits();
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    addNote(input);
    setInput("");
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    editNote(editingId, editText);
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const confirmDelete = (note) => {
    Alert.alert("Delete note?", "This note will be removed permanently.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteNote(note.id),
      },
    ]);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
    >
      <ScreenHeader
        eyebrow="Personal Journal"
        title="My Notes"
        subtitle="Quick thoughts and reminders synced with your Home screen."
      />

      {/* Add Note Input Bar */}
      <View style={ph.quickAddCard}>
        <View style={ph.quickInputRow}>
          <Ionicons
            name="pencil-outline"
            size={18}
            color={colors.accentLight}
            style={ph.quickInputIcon}
          />
          <TextInput
            style={ph.quickInput}
            placeholder="Write a note..."
            placeholderTextColor={colors.textDim}
            value={input}
            onChangeText={setInput}
          />
        </View>
        <TouchableOpacity
          style={[ph.quickBtn, { marginTop: 10 }]}
          onPress={handleAdd}
          activeOpacity={0.85}
        >
          <Ionicons name="add-circle-outline" size={16} color={colors.text} />
          <Text style={ph.quickBtnText}>Add Note</Text>
        </TouchableOpacity>
      </View>

      {/* Notes List */}
      {notes.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No notes yet"
          message="Write your first note above. Notes you add on the Home screen also appear here."
        />
      ) : (
        notes.map((note) => {
          const isEditing = editingId === note.id;
          return (
            <View key={note.id} style={ph.noteCard}>
              {isEditing ? (
                <>
                  <TextInput
                    style={ph.noteInput}
                    value={editText}
                    onChangeText={setEditText}
                    autoFocus
                    placeholderTextColor={colors.textDim}
                  />
                  <View style={ph.noteActionsRow}>
                    <TouchableOpacity style={ph.addBtn} onPress={saveEdit}>
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color={colors.text}
                      />
                      <Text style={ph.addBtnText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={ph.noteActionBtn}
                      onPress={cancelEdit}
                    >
                      <Text style={ph.noteActionText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <>
                  <View style={ph.noteHeaderRow}>
                    <View style={ph.noteTimeRow}>
                      <Ionicons
                        name="time-outline"
                        size={12}
                        color={colors.textDim}
                      />
                      <Text style={ph.noteMeta}>
                        {formatTimestamp(note.createdAt)}
                      </Text>
                    </View>
                  </View>

                  <Text style={ph.noteText}>{note.text}</Text>

                  <View style={ph.noteActionsRow}>
                    <TouchableOpacity
                      style={ph.noteActionBtn}
                      onPress={() => startEdit(note)}
                    >
                      <Ionicons
                        name="pencil-outline"
                        size={13}
                        color={colors.accentLight}
                      />
                      <Text style={ph.noteActionText}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[ph.noteActionBtn, ph.noteActionDanger]}
                      onPress={() => confirmDelete(note)}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={13}
                        color={colors.dangerText}
                      />
                      <Text style={ph.noteActionDangerText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}
