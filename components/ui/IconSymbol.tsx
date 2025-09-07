import MaterialIcons from '@expo/vector-icons/MaterialIcons';
// Removed import from 'expo-symbols' as the module does not exist

// Define SFSymbol type inline based on the keys used in MAPPING
type SFSymbol = 'house.fill' | 'paperplane.fill' | 'chevron.left.forwardslash.chevron.right' | 'exclamationmark.triangle.fill';

// Define SymbolWeight as unknown or remove if not used
type SymbolWeight = unknown;
import React from 'react';
import { OpaqueColorValue, StyleProp, TextStyle } from 'react-native';

const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'exclamationmark.triangle.fill': 'warning',
} as Partial<
  Record<
    SFSymbol,
    React.ComponentProps<typeof MaterialIcons>['name']
  >
>;

export type IconSymbolName = keyof typeof MAPPING;

interface IconSymbolProps {
  name: IconSymbolName;
  size?: number;
  color?: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}

export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}