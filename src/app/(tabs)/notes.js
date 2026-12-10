// [PLACEHOLDER UI - Notes Management Screen]
// Allows adding, editing, and deleting notes using shared HabitContext state.

import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useHabits } from "../../data/HabitContext";
import { placeholderStyles, styles } from "../../styles/styles";

export default function NotesScreen() {
  const { notes, addNote, editNote, deleteNote } = useHabits();

  const [newNoteText, setNewNoteText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  function handleAddNote() {
    if (newNoteText.trim() === "") {
      return;
    }
    addNote(newNoteText);
    setNewNoteText("");
  }

  function startEdit(note) {
    setEditingId(note.id);
    setEditingText(note.text);
  }

  function handleSaveEdit() {
    if (editingId === null || editingText.trim() === "") {
      return;
    }
    editNote(editingId, editingText);
    setEditingId(null);
    setEditingText("");
  }

  return (
    <View style={styles.container}>
      <Text style={placeholderStyles.helperText}>
        [Notes Design Area Placeholder]
      </Text>
      <Text style={styles.title}>My Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Write a note..."
        placeholderTextColor="gray"
        value={newNoteText}
        onChangeText={setNewNoteText}
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={handleAddNote}>
          <Text style={styles.buttonText}>Add Note</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ marginTop: 12 }}>
        {notes.length === 0 ? (
          <Text style={placeholderStyles.helperText}>No notes saved yet.</Text>
        ) : (
          notes.map((note) => {
            const isEditing = editingId === note.id;

            return (
              <View key={note.id} style={styles.card}>
                {isEditing ? (
                  <>
                    <TextInput
                      style={styles.input}
                      value={editingText}
                      onChangeText={setEditingText}
                      placeholderTextColor="gray"
                    />
                    <View style={placeholderStyles.actionRow}>
                      <TouchableOpacity
                        style={styles.button}
                        onPress={handleSaveEdit}
                      >
                        <Text style={styles.buttonText}>Save</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={placeholderStyles.smallButton}
                        onPress={() => {
                          setEditingId(null);
                          setEditingText("");
                        }}
                      >
                        <Text style={placeholderStyles.smallButtonText}>
                          Cancel
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={styles.text}>{note.text}</Text>
                    <Text style={placeholderStyles.helperText}>
                      Saved: {note.createdAt}
                    </Text>
                    <View style={placeholderStyles.actionRow}>
                      <TouchableOpacity
                        style={placeholderStyles.smallButton}
                        onPress={() => startEdit(note)}
                      >
                        <Text style={placeholderStyles.smallButtonText}>
                          Edit
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={placeholderStyles.deleteButton}
                        onPress={() => deleteNote(note.id)}
                      >
                        <Text style={placeholderStyles.smallButtonText}>
                          Delete
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}
