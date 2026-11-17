import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
const formScreen = () => {
  const { title, isbn, totalPages, language } = useLocalSearchParams<{
    title: string;
    isbn: string;
    totalPages: string;
    language: string;
  }>();
  const theme = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.formFields}>
        <Text style={[ styles.highlightText ,{color: theme.primary}]}>Book Info</Text>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>Title</Text>
          <TextInput
            defaultValue={title}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>ISBN</Text>
          <TextInput
            defaultValue={isbn}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>Total Pages</Text>
          <TextInput
            defaultValue={totalPages}
            keyboardType="numeric"
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>Language</Text>
          <TextInput
            defaultValue={language}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  formFields: {
    gap: 8,
  },
  field: {
    gap: 4,
  },
  highlightText: {
    fontWeight: 'bold',
    fontSize: 21,
    marginBottom: 12,
  },
  textinput: {
    fontSize: 16,
    padding: 8,
    borderRadius: 5,
  },
});

export default formScreen;