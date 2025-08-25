import React from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import { darkBrown } from './Constants';

const NormalField = ({
  placeholder,
  iconComponent,
  value,
  onChangeText,
  editable,
  style,
}) => {
  return (
    <View style={styles.container}>
      {iconComponent}
      <TextInput
        style={[styles.textInput, style]}
        placeholderTextColor="#595959"
        color="black"
        autoCapitalize="none"
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  textInput: {
    borderRadius: 5,
    color: darkBrown,
    fontSize: 16,
    paddingHorizontal: 10,
    // width: '90%',
    width: "100%",
    backgroundColor: 'rgb(220,220,220)',
    marginBottom: 30,
    paddingLeft: 40,
  },
});
export default NormalField;
