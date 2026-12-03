import React from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Ripple from './Ripple';
type ButtonProps = {
  onPress?: () => void;
  children: React.ReactNode;
}

const ButtonPrimary = ({onPress, children} : ButtonProps) => {
  const theme = useTheme();
  return (
    <Ripple style={[styles.button, {backgroundColor: theme.primary}]} onPress={onPress}>
      {children}
    </Ripple>
  )
}

export default ButtonPrimary

const styles = StyleSheet.create({
  button: {
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  }
})