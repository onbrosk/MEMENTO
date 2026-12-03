import * as ImagePicker from 'expo-image-picker';
import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import Camera from '../assets/svgs/darkThemed/camera.svg';
import Clipboard from '../assets/svgs/darkThemed/clipboard.svg';
import Gallery from '../assets/svgs/darkThemed/gallery.svg';
import Url from '../assets/svgs/darkThemed/url.svg';
import { useTheme } from '../hooks/useTheme';
import CustomModal from './CustomModal';
import Ripple from './Ripple';
type ModalProps = {
  modalVisible?: boolean;
  setModalVisible: (visible: boolean) => void;
  onPhotoSelected: (val: string) => void;
};


const AddingBookMethodsModal = ({ modalVisible, setModalVisible, onPhotoSelected }: ModalProps) => {
  const theme = useTheme();
  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync();
    setModalVisible(false)
    if (!result.canceled) {
      onPhotoSelected(result.assets[0].uri);
    }
  }
  const PickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync();
    setModalVisible(false);
    if (!result.canceled) {
      onPhotoSelected(result.assets[0].uri);
    }
  }
  return (
    <CustomModal modalVisible={modalVisible} setModalVisible={setModalVisible}>
      <Ripple style={[styles.button]} onPress={() => takePhoto()}>
          <Camera width={25} height={25} stroke={theme.text} />
          <Text style={{ color: theme.text }} >Take photo</Text>
        </Ripple>
      <Ripple style={[styles.button]} onPress={() => PickFromGallery()} >
          <Gallery width={25} height={25} fill={theme.text} />
          <Text style={{ color: theme.text }}>From gallery</Text>
        </Ripple>
      <Link href="/searchOnline" onPress={() => { setModalVisible(false) }}>
        <Ripple style={[styles.button]}>
          <Url width={25} height={25} fill={theme.text} />
          <Text style={{ color: theme.text }}>Input url</Text>
        </Ripple>
      </Link >
            <Link href="/searchOnline" onPress={() => { setModalVisible(false) }}>
        <Ripple style={[styles.button]}>
          <Clipboard width={25} height={25} stroke={theme.text} />
          <Text style={{ color: theme.text }}>From clipboard</Text>
        </Ripple>
      </Link >
    </CustomModal>
  )
}

const styles = StyleSheet.create({
  icons: {
    width: 50,
    height: 50,
    marginBottom: 10
  },
  button: {
    width: '100%',
    minHeight: 64,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 16,
  }
})
export default AddingBookMethodsModal
