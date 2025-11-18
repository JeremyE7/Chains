import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';

const AuthScreen = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState(false);

  const colors = {
    primary: theme.colors.loginPrimary,
    backgroundDark: theme.colors.backgroundDark,
    white: theme.colors.white,
    secondaryText: theme.colors.textSecondaryDark,
    white10: 'rgba(255, 255, 255, 0.1)',
    white20: 'rgba(255, 255, 255, 0.2)',
    error: theme.colors.error,
    success: theme.colors.success,
  };

  const SocialButton = ({ service }) => (
    <TouchableOpacity style={styles.socialButton}>
      <Text style={styles.socialButtonText}>Registrarse con {service}</Text>
    </TouchableOpacity>
  );

  const FormInput = ({
    label,
    placeholder,
    secureTextEntry = false,
    isValid = true,
    isOptional = false,
  }) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, !isValid && { borderColor: colors.error }]}
          placeholder={placeholder}
          placeholderTextColor={colors.secondaryText}
          secureTextEntry={secureTextEntry}
        />
        {!isOptional && (
          <View style={[styles.inputIcon, { backgroundColor: isValid ? colors.success : colors.error }]}>
            <MaterialCommunityIcons name={isValid ? 'check' : 'close'} size={20} color={colors.white} />
          </View>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.backgroundDark }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <MaterialCommunityIcons name="link-variant" size={48} color={colors.primary} />
        <Text style={styles.title}>{isLogin ? 'Iniciar Sesión' : 'Únete a Chains'}</Text>
        <Text style={styles.subtitle}>
          {isLogin ? 'Bienvenido de nuevo' : 'Regístrate rápidamente con:'}
        </Text>

        {!isLogin && (
          <View style={styles.socialContainer}>
            <SocialButton service="Google" />
            <SocialButton service="Facebook" />
            <SocialButton service="Twitter" />
          </View>
        )}

        <Text style={styles.separator}>
          {isLogin ? 'O inicia sesión con tu email' : 'O regístrate con tu email'}
        </Text>

        {!isLogin && <FormInput label="Nombre de usuario" placeholder="Elige tu @usuario" isValid={true} />}
        <FormInput label="Email" placeholder="tuemail@ejemplo.com" isValid={true} />
        <FormInput
          label="Contraseña"
          placeholder="Crea una contraseña segura"
          secureTextEntry
          isValid={false}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary, marginTop: 24 }]}
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
          })}>
          <Text style={[styles.buttonText, { color: colors.backgroundDark }]}>
            {isLogin ? 'Iniciar Sesión' : 'Crear cuenta'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ marginTop: 24 }}>
          <Text style={styles.toggleText}>
            {isLogin ? '¿No tienes una cuenta? ' : '¿Ya tienes una cuenta? '}
            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
              {isLogin ? 'Regístrate' : 'Inicia sesión'}
            </Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    alignItems: 'center',
    padding: 24,
  },
  title: {
    color: theme.colors.white,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
  },
  subtitle: {
    color: theme.colors.textSecondaryDark,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  socialContainer: {
    width: '100%',
    marginTop: 24,
    gap: 12,
  },
  socialButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  socialButtonText: {
    color: theme.colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  separator: {
    color: theme.colors.textSecondaryDark,
    fontSize: 16,
    marginVertical: 32,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  inputLabel: {
    color: theme.colors.white,
    fontSize: 16,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    paddingHorizontal: 16,
    color: theme.colors.white,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  inputIcon: {
    height: 56,
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: 'bold',
  },
  toggleText: {
    color: theme.colors.textSecondaryDark,
    fontSize: 14,
  },
});

export default AuthScreen;
