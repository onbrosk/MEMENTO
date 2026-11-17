import Ripple from '@/components/Ripple';
import { BookVolume, searchBooks } from '@/lib/booksApi';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Send from '../../assets/svgs/darkThemed/send.svg';
import { useTheme } from '../../hooks/useTheme';
const searchOnline = () => {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<BookVolume[]>([]);
  const handleSearch = async () => {
    try {
      const results = await searchBooks(query);
      setBooks(results.items ?? []);
    } catch (error) {
      console.error('Book search failed:', error);
    }
  }
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.containerRow, { backgroundColor: theme.background }]}>
        <TextInput onChangeText={(textValue) => setQuery(textValue)} placeholder='Search' placeholderTextColor={theme.textMuted} style={[styles.textinput,
        { backgroundColor: theme.backgroundSecondary, color: theme.text }]} />
        <Ripple onTap={handleSearch}>
          <Send fill={theme.primary} height={30} width={30} />
        </Ripple>
      </View>
      <ScrollView style={styles.results}>
        {books.map((book) => (
          <View key={book.id} style={styles.book}>
            <Text style={{ color: theme.text, fontWeight: '600' }}>
              {book.volumeInfo.title}
            </Text>
            <Text style={{ color: theme.textMuted }}>
              {book.volumeInfo.authors?.join(', ') ?? 'Unknown author'}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerRow: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: '100%',
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  highlightText: {
    fontWeight: 'bold',
    fontSize: 21,
    marginBottom: 12,
  },
  textinput: {
    width: '85%',
    height: 44,
    fontSize: 16,
    padding: 8,
    borderRadius: 5,
  },
  results: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
  },
  book: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#888',
  },
});



export default searchOnline