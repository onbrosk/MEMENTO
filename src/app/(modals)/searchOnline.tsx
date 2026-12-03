import Ripple from "@/components/Ripple";
import { BookVolume, searchBooks } from "@/lib/booksApi";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Book from '../../assets/svgs/darkThemed/book.svg';
import Send from "../../assets/svgs/darkThemed/send.svg";
import { useTheme } from "../../hooks/useTheme";

const SearchOnline = () => {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<BookVolume[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadingMoreRef = useRef(false);
  const sendWidth = useSharedValue(0);
  const sendButtonStyle = useAnimatedStyle(() => ({
    width: withTiming(sendWidth.value, { duration: 200 }),
  }));

  const handleSearch = async () => {
    try {
      loadingMoreRef.current = true;
      setLoadingMore(true);
      const results = await searchBooks(query, 0);
      const items = results.items ?? [];
      setBooks(items);
      setTotalItems(results.totalItems);
    } catch (error) {
      console.error("Book search failed:", error);
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  };

  const handleLoadMore = async () => {
    if (
      loadingMoreRef.current ||
      books.length >= totalItems
    ) {
      return;
    }

    try {
      loadingMoreRef.current = true;
      setLoadingMore(true);
      const results = await searchBooks(query, books.length);
      const items = results.items ?? [];
      setBooks((currentBooks) => {
        const existingIds = new Set(currentBooks.map((book) => book.id));
        const newBooks = items.filter((book) => !existingIds.has(book.id));
        return [...currentBooks, ...newBooks];
      });
      setTotalItems(results.totalItems);
    } catch (error) {
      console.error("Book search failed:", error);
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  };

  const handleQueryChange = (text: string) => {
    setQuery(text);
    sendWidth.value = text ? 40 : 0;
  };


  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View
        style={[styles.containerRow, { backgroundColor: theme.background }]}
      >
        <TextInput
          onChangeText={handleQueryChange}
          placeholder="Search"
          placeholderTextColor={theme.textMuted}
          style={[
            styles.textInput,
            {
              backgroundColor: theme.backgroundSecondary,
              color: theme.text,
            },
          ]}
        />
        <Animated.View style={[styles.sendButton, sendButtonStyle]}>
          <Ripple onPress={handleSearch} style={styles.sendButtonRipple}>
            <Send width={30} height={30} fill={theme.primary} />
          </Ripple>
        </Animated.View>
      </View>

      <FlatList
        style={styles.results}
        data={books}
        keyExtractor={(book) => book.id}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={loadingMore ? <Text style={[styles.loadingText, { color: theme.textMuted }]}>Loading...</Text> : undefined}
        renderItem={({ item: book }) => {
          const imageUrl =
            book.volumeInfo.imageLinks?.thumbnail ??
            book.volumeInfo.imageLinks?.smallThumbnail;
          const isbn =
            book.volumeInfo.industryIdentifiers?.find(
              (item) => item.type === "ISBN_13",
            )?.identifier ??
            book.volumeInfo.industryIdentifiers?.find(
              (item) => item.type === "ISBN_10",
            )?.identifier ??
            "";

          return (
            <Ripple
              style={styles.book}
              onPress={() =>
                router.push({
                  pathname: "/form",
                  params: {
                    title: book.volumeInfo.title ?? "",
                    isbn,
                    totalPages: book.volumeInfo.pageCount?.toString() ?? "",
                    language: book.volumeInfo.language ?? "",
                  },
                })
              }
            >
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.bookImage} />
              ) : (
                <View
                  style={[
                    styles.bookImage,
                    {
                      backgroundColor: theme.backgroundSecondary,
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  ]}
                >
                  <Book width={50} height={50} />
                </View>
              )}
              <View style={styles.bookText}>
                <Text style={{ color: theme.text, fontWeight: "600" }}>
                  {book.volumeInfo.title}
                </Text>
                <Text style={{ color: theme.textMuted }}>
                  {book.volumeInfo.authors?.join(", ") ?? "Unknown author"}
                </Text>
                <Text style={{ color: theme.textMuted }}>
                  language: {book.volumeInfo.language ?? "Unknown"}
                </Text>
              </View>
            </Ripple>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  containerRow: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: "100%",
    height: 44,
    flexDirection: "row",
    alignItems: "center",
  },
  textInput: {
    flex: 1,
    minWidth: 0,
    height: 44,
    fontSize: 16,
    paddingVertical: 8,
    borderRadius: 5,
  },
  sendButton: {
    height: 45,
    width: 45,
    overflow: "hidden",
  },
  sendButtonRipple: {
    flex: 1,
    paddingLeft: 8,
    justifyContent: "center",
    alignContent: "center",
    borderRadius: 5,
    width: "100%",
  },
  results: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 20,
  },
  book: {
    flex: 1,
    gap: 8,
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#888",
  },
  bookImage: {
    width: 80,
    height: 120,
    borderRadius: 5
  },
  bookText: {
    marginTop: 8,
    gap: 4,
    flexShrink: 1,
  },
  loadingText: {
    paddingVertical: 16,
    textAlign: "center",
  },
});

export default SearchOnline;
