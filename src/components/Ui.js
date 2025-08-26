import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../theme';

export function Title({ children }) {
	return (
		<Text style={{ fontSize: typography.title, fontWeight: '700', color: colors.gray700 }}>
			{children}
		</Text>
	);
}

export function Subtitle({ children, color = colors.gray500 }) {
	return (
		<Text style={{ fontSize: typography.subtitle, color, marginTop: spacing.sm }}>
			{children}
		</Text>
	);
}

export function Card({ children, backgroundColor = colors.white, style }) {
	return (
		<View
			style={{
				backgroundColor,
				borderRadius: radii.lg,
				padding: spacing.xl,
				marginVertical: spacing.md,
				...shadows.card,
				...(style || {}),
			}}
		>
			{children}
		</View>
	);
}

export function ThemedButton({ title, onPress, variant = 'primary', disabled = false }) {
	const isPrimary = variant === 'primary';
	const bg = disabled ? colors.gray300 : isPrimary ? colors.green : colors.black;
	const textColor = colors.white;
	return (
		<TouchableOpacity
			activeOpacity={0.85}
			onPress={onPress}
			disabled={disabled}
			style={{
				backgroundColor: bg,
				paddingVertical: spacing.md,
				paddingHorizontal: spacing.xl,
				borderRadius: radii.xl,
				alignItems: 'center',
				justifyContent: 'center',
				marginTop: spacing.lg,
			}}
		>
			<Text style={{ color: textColor, fontSize: typography.body, fontWeight: '600' }}>{title}</Text>
		</TouchableOpacity>
	);
}

export function ErrorText({ children }) {
	return (
		<Text style={{ color: colors.red, marginTop: spacing.sm, fontSize: typography.small }}>
			{children}
		</Text>
	);
}