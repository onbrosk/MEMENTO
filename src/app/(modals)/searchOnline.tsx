import Ripple from '@/components/Ripple';
import { BookVolume, searchBooks } from '@/lib/booksApi';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Send from '../../assets/svgs/darkThemed/send.svg';
import { useTheme } from '../../hooks/useTheme';
const SearchOnline = () => {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<BookVolume[]>([]);
  const handleSearch = async () => {
    try {
      const results = await searchBooks(query);
      const items = results.items ?? [];
      console.log('Book search results:', items);
      setBooks(items);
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
        {books.map((book) => {
          const imageUrl =
            book.volumeInfo.imageLinks?.thumbnail ??
            book.volumeInfo.imageLinks?.smallThumbnail;

          return (
            <View key={book.id} style={styles.book}>
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.bookImage} />
              ) : null}
              <View style={styles.bookText}>
                <Text style={{ color: theme.text, fontWeight: '600' }}>
                  {book.volumeInfo.title}
                </Text>
                <Text style={{ color: theme.textMuted }}>
                  {book.volumeInfo.authors?.join(', ') ?? 'Unknown author'}
                </Text>

              </View>
            </View>
          );
        })}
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
    flex: 1,
    gap: 8,
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#888',
  },
  bookImage: {
    width: 80,
    height: 120,
  },
  bookDetails: {
    flex: 1,
    minWidth: 0,
  },
  bookText: {
    marginTop: 8,
    gap: 4,
    flexShrink: 1,
  }
});



export default SearchOnline