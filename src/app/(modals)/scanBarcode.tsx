import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  AppState,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { findBookByIsbn } from '../../lib/booksApi';
const ScanBarcode = () => {
  const router = useRouter();
  const [permission, requestPermission, getPermission] = useCameraPermissions();
  const permissionRequestStarted = useRef(false);
  const [scanned, setScanned] = useState(false);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const theme = useTheme();
  useEffect(() => {
    if (!permission || permission.granted || permissionRequestStarted.current) {
      return;
    }

    permissionRequestStarted.current = true;
    void requestPermission().catch((error: unknown) => {
      console.error('Failed to request camera permission:', error);
    });
  }, [permission, requestPermission]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void getPermission().catch((error: unknown) => {
          console.error('Failed to refresh camera permission:', error);
        });
      }
    });

    return () => subscription.remove();
  }, [getPermission]);

  const handleBarCodeScanned = async ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    setIsLookingUp(true);
    setMessage(null);

    try {
      const book = await findBookByIsbn(data);
      console.log('Book found:', book);
      await router.push({
        pathname: '/form',
        params: {
          title: book?.volumeInfo.title ?? '',
          isbn: data,
          totalPages: book?.volumeInfo.pageCount?.toString() ?? '',
          language: book?.volumeInfo.language ?? '',
        },
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Book lookup failed.');
    } finally {
      setIsLookingUp(false);
    }
  };
  const requestCameraPermission = async () => {
    if (permission?.canAskAgain) {
      await requestPermission();
      return;
    }

    await Linking.openSettings();
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <TouchableOpacity
          style={[styles.permissionButton, { backgroundColor: theme.primary }]}
          onPress={requestCameraPermission}
        >
          <Text style={[styles.message, { color: theme.background }]}>
            {permission.canAskAgain
              ? 'Tap to allow camera access'
              : 'Tap to open Settings and allow camera access'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13'],
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
  },
  permissionButton: {
    alignSelf: 'center',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'column',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
});

export default ScanBarcode;
