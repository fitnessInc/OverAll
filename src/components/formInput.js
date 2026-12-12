import React, { forwardRef, useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './colorComponent';



const FormInput = forwardRef(({ label, icon, error, secure = false, className = '',style, ...props }, ref) => {

  const [hidden, setHidden] = useState(secure);
  const [focused, setFocused] = useState(false);
  const { colors } = useTheme();

  const borderColor = error
    ? 'border-red-500'
    : focused
      ? 'border-emerald-500'
      : 'border-white/30';
  return (
    <View className={`w-full mb-4 ${className}`}>
      {label && (
        <Text className="text-white text-sm font-semibold mb-1.5 ml-1">
          {label}
        </Text>
      )}

      <View
        className={`flex-row items-center bg-black/40 rounded-xl px-4 h-14 border ${borderColor}`}
      >
        {icon && (
          <Ionicons name={icon} size={20} color={colors.textMuted} style={{ marginRight: 10 }} />
        )}

        <TextInput
          ref={ref}
          className="flex-1 text-white text-base"
          style={[{ color: colors.text }, style]}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />

        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#d1d5db"
            />
          </Pressable>
        )}
      </View>

      {error && (
        <Text className="text-red-400 text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
}
);

export default FormInput;


