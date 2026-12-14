import Ripple from "@/components/Ripple";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import { useTheme } from "../hooks/useTheme";
type SuggestionProps = {
  title: string;
  input?: string;
  maxSuggestions?: 5;
}

const Suggestions = ({ title, input, maxSuggestions }: SuggestionProps) => {
  const theme = useTheme();
  const [inputVal, setInput] = useState(input ?? "");

  const [isAuthorSuggestionsVisible, setIsAuthorSuggestionsVisible] =
    useState(false);
  const [authorSuggestions, setAuthorSuggestions] = useState<
    Array<{ name: string }>
  >([{ name: "person1" }, { name: "person2" }, { name: "person3" }]);

  const optionHeight = 25;
  const height = useSharedValue(0);
  const opacity = useSharedValue(0);
  const suggestionStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: opacity.value,
  }));

  return (
    <View style={styles.field}>
          <Text style={{ color: theme.text }}>{title}</Text>
          <TextInput
            value={inputVal}
        onChangeText={setInput}
        onFocus={() => {
          height.value = withDelay(100, withSpring(100, { duration: 250 }));
          setIsAuthorSuggestionsVisible(true);
          opacity.value = withSpring(1, { duration: 100 });
        }}
        onBlur={() => {
          height.value = withSpring(0, { duration: 250 });
          opacity.value = withDelay(100, withSpring(0, { duration: 100 }));
        }}
        style={[
          styles.textinput,
          { backgroundColor: theme.backgroundSecondary, color: theme.text },
        ]}
      />
      <Animated.View
        style={[styles.sugestions, suggestionStyle, {
          height: height,
          opacity: opacity,
          borderColor: theme.primary,
          backgroundColor: theme.backgroundSecondary,
            }]}
          >
            {authorSuggestions.map((author, index) => (
              <Ripple style={{ height: optionHeight }} key={index} onPress={() => setInput(author.name)}>
                <Text style={{ color: theme.text }}>{author.name}</Text>
              </Ripple>
            ))}
          </Animated.View>
        </View>
  )
}

const styles = StyleSheet.create({
  sugestions: {
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    paddingTop: -4,
    position: "absolute",
    top: 60,
    zIndex: 1,
    width: "100%",
    gap: 4,
    padding: 4,
    paddingStart: 2,
    borderStyle: "solid",
    overflow: "hidden",
  },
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
  }
});


export default Suggestions