import Ripple from "@/components/Ripple";
import { StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import type { Author } from '../db/query/authors';
import { useTheme } from "../hooks/useTheme";
type SuggestionProps = {
  name: string;
  input: string;
  maxSuggestions?: 5;
  onChangeText: ((text: string) => unknown) | undefined;
  suggestions: Author[];
}

const Suggestions = ({ name: title, input, maxSuggestions, onChangeText, suggestions }: SuggestionProps) => {
  const theme = useTheme();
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
        value={input}
        onChangeText={onChangeText}
        onFocus={() => {
          height.value = withDelay(100, withSpring(100, { duration: 250 }));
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
        {
          suggestions.map((author, index) => (
            <Ripple style={{ height: optionHeight }} key={index} onPress={() => onChangeText?.(author.name)}>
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