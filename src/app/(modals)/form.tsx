import ButtonPrimary from "@/components/ButtonPrimary";
import Ripple from "@/components/Ripple";
import type { Author } from "@/db/query/authors";
import { createAuthor, searchAuthorByName, searchAuthorsByName } from "@/db/query/authors";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import Camera from "../../assets/svgs/darkThemed/camera.svg";
import AddingBookCoverMethodsModal from "../../components/AddingBookCoverMethodsModal";
import InputWithSuggestions from '../../components/InputWithSuggestions';
import { createBook } from "../../db/query/books";
import { createBookLanguage, getBookLanguages } from "../../db/query/booksLanguages";
import { getFolders } from "../../db/query/folders";
import { useTheme } from "../../hooks/useTheme";
const formScreen = () => {
  const { title, isbn, author, totalPages, language } = useLocalSearchParams<{
    title: string;
    isbn: string;
    author: string;
    totalPages: string;
    language: string;
  }>();
  const theme = useTheme();
  const [bookTitle, setBookTitle] = useState(title ?? "");
  const [authorName, setAuthorName] = useState(author ?? "");
  const [bookIsbn, setBookIsbn] = useState(isbn ?? "");
  const [pages, setPages] = useState(totalPages ?? "");
  const [bookLanguage, setBookLanguage] = useState(language ?? "English");
  const [photoUri, setPhotoUri] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [authorsSuggestions, setAuthorsSuggestions] = useState<Author[]>([]);

  const AuthorSuggestions = async () => {
    const authors = await searchAuthorsByName('');
    if (!authors) return;
    return authors
  }

  const saveBook = async () => {
    try {
      const [existingAuthor] = await searchAuthorByName(authorName);
      const selectedAuthor = existingAuthor ?? await createAuthor({ name: authorName });
      const folders = await getFolders();
      const defaultFolder = folders.find((folder) => folder.name === "Uncategorized");
      if (!defaultFolder) throw new Error("Default folder is missing");

      const normalizedLanguage = bookLanguage.trim() || "English";
      const languages = await getBookLanguages();
      const selectedLanguage =
        languages.find(
          (item) => item.language.toLowerCase() === normalizedLanguage.toLowerCase(),
        ) ?? await createBookLanguage({ language: normalizedLanguage });

      await createBook({
        title: bookTitle,
        authorId: selectedAuthor.id,
        isbn: bookIsbn,
        pages: Number(pages),
        photosDir: photoUri || null,
        folderId: defaultFolder.id,
        languageId: selectedLanguage.id,
      });
    } catch (error) {
      console.error("Error saving book:", error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.formFields}>
        <Text style={[styles.highlightText, { color: theme.primary }]}>
          Book Info
        </Text>
        <View style={styles.center}>
          <Ripple
            onPress={() => setModalVisible(true)}
            style={[
              {
                backgroundColor
                  : theme.backgroundSecondary
              },
              styles.bookCover,
              styles.center,
            ]}
          >
            {photoUri ? (
              <Image source={photoUri} style={styles.bookCover} />
            ) : (
              <Camera width={40} height={40} stroke={theme.primary} />
            )}
          </Ripple>
        </View>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>Title</Text>
          <TextInput
            value={bookTitle}
            onChangeText={setBookTitle}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
        <InputWithSuggestions name="Author" input={authorName} onChangeText={setAuthorName} suggestions={authorsSuggestions} />
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>ISBN</Text>
          <TextInput
            value={bookIsbn}
            onChangeText={setBookIsbn}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
        <View style={styles.field}>
          <Text style={{ color: theme.text }}>Total Pages</Text>
          <TextInput
            value={pages}
            onChangeText={setPages}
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
            value={bookLanguage}
            onChangeText={setBookLanguage}
            style={[
              styles.textinput,
              { backgroundColor: theme.backgroundSecondary, color: theme.text },
            ]}
          />
        </View>
      </View>
      <View>
        <ButtonPrimary onPress={saveBook} >
          <Text style={{ color: theme.background, fontSize: 18, fontWeight: 'bold' }}>Save</Text>
        </ButtonPrimary>
      </View>
      <AddingBookCoverMethodsModal
        onPhotoSelected={setPhotoUri}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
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
    fontWeight: "bold",
    fontSize: 21,
    marginBottom: 12,
  },
  textinput: {
    fontSize: 16,
    padding: 8,
    borderRadius: 5,
  },
  bookCover: {
    width: 90,
    height: 130,
    borderRadius: 4,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default formScreen;
