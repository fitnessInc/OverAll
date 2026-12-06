

import React, { useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
 import { auth } from "../../firebase/configue";            
import FormInput from "../components/formInput";  

const LoggingScreen = ({ navigation }) => {
  const passwordRef = useRef(null);

  const {
    control,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: '', password: '' } });

  const onSubmit = async ({ email, password }) => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // onAuthStateChanged in Navigation handles the redirect
    } catch (e) {
      setError('root', { message: authError(e.code) });
    }
  };

  const onForgotPassword = async () => {
    const email = getValues('email').trim();
    if (!email) {
      setError('email', { message: 'Enter your email to reset your password' });
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      setError('root', { message: 'Reset link sent. Check your inbox.' });
    } catch (e) {
      setError('root', { message: authError(e.code) });
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="flex-1 justify-center px-6">
        <Text className="text-white text-3xl font-bold text-center mb-8">
          Welcome back
        </Text>

        <Controller
          control={control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
          }}
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <FormInput
              ref={ref}
              label="Email"
              icon="person"
              placeholder="you@example.com"
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          rules={{ required: 'Password is required' }}
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <FormInput
              ref={(el) => {
                ref(el);              // lets React Hook Form focus it on error
                passwordRef.current = el; // lets the email field jump here
              }}
              label="Password"
              icon="lock-closed"
              placeholder="••••••••"
              secure
              textContentType="password"
              autoComplete="password"
              returnKeyType="done"
              onSubmitEditing={handleSubmit(onSubmit)}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
            />
          )}
        />

        <Pressable onPress={onForgotPassword} className="self-end mb-4" hitSlop={8}>
          <Text className="text-white/80 text-sm underline">Forgot password?</Text>
        </Pressable>

        {errors.root && (
          <Text className="text-red-400 text-sm text-center mb-3">
            {errors.root.message}
          </Text>
        )}

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className={`h-14 rounded-xl items-center justify-center ${
            isSubmitting ? 'bg-emerald-700' : 'bg-emerald-500 active:bg-emerald-600'
          }`}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-base font-bold">Log in</Text>
          )}
        </Pressable>

        <View className="flex-row justify-center mt-6">
          <Text className="text-white/80">Don't have an account? </Text>
          <Pressable onPress={() => navigation.navigate('SingUp')} hitSlop={8}>
            <Text className="text-emerald-400 font-bold">Sign up</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

function authError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address looks invalid.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Try again later.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export default LoggingScreen;