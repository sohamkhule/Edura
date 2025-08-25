import React, { useState } from 'react';
import { TextInput, View, StyleSheet, TouchableOpacity } from 'react-native';
import { darkBrown } from './Constants';
import Entypo from 'react-native-vector-icons/Entypo';

const PasswordField = ({
  editable,
  placeholder,
  iconComponent,
  value,
  onChangeText,
}) => {
  const [passwordVisible, setPasswordVisible] = useState(true);
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <View style={styles.container}>
      {iconComponent}
      <TextInput
        style={styles.textInput}
        placeholderTextColor="#595959"
        color="black"
        autoCapitalize="none"
        placeholder={placeholder}
        secureTextEntry={passwordVisible}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        autoCorrect={false}
      />
      <TouchableOpacity onPress={togglePasswordVisibility} style={styles.icon}>
        <Entypo
          name={passwordVisible ? 'eye-with-line' : 'eye'}
          size={22}
          color="#595959"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  icon: {
    marginBottom: 28,
    marginLeft: -35,
  },
  textInput: {
    borderRadius: 5,
    color: darkBrown,
    fontSize: 16,
    paddingHorizontal: 10,
    // width: '90%',
    width: '100%',
    backgroundColor: 'rgb(220,220,220)',
    marginBottom: 30,
    paddingLeft: 40,
  },
});
export default PasswordField;
