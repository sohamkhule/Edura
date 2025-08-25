import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export default function Button({
  bgColor,
  btnLabel,
  textColor,
  Press,
  textStyle,
  buttonStyle,
  loadingSave,
}) {
  return (
    <TouchableOpacity
      onPress={Press}
      style={[
        {
          backgroundColor: bgColor,
          borderRadius: 7,
          alignItems: 'center',
          justifyContent: 'center',
          width: '29%',
          height: 45,
          marginVertical: 20,
        },
        buttonStyle,
      ]}>
      <Text
        style={[
          { color: textColor, fontSize: 25, fontWeight: '500' },
          textStyle,
        ]}>
        {loadingSave ? 'Saving...' : btnLabel}
      </Text>
    </TouchableOpacity>
  );
}
