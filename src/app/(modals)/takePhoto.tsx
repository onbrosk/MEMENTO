import {
  StyleSheet,
  Text
} from "react-native";
export default function TakePhoto() {
  return <Text>takePhoto oppened</Text>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    textAlign: "center",
  },
  message: {
    textAlign: "center",
  },
  camera: {
    flex: 1,
  },
  captureButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    borderRadius: 24,
    width: 50,
    height: 50,
    backgroundColor: "#fff",
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonText: {
    color: "#000",
    fontWeight: "600",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "column",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  permissionButton: {
    alignSelf: "center",
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
});
