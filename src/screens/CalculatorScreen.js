import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, View } from 'react-native';
import { Card, ErrorText, ThemedButton, Title } from '../components/Ui';
import { colors, radii, spacing, typography } from '../theme';
import { VAT_RATE, calculateVat, parseAmount } from '../utils/vat';

export default function CalculatorScreen({ onBack, onCalculate }) {
	const [input, setInput] = useState('');
	const amount = useMemo(() => parseAmount(input), [input]);
	const isValid = useMemo(() => !isNaN(amount) && amount >= 0, [amount]);

	return (
		<KeyboardAvoidingView
			style={{ flex: 1 }}
			behavior={Platform.select({ ios: 'padding', android: undefined })}
		>
			<Title>Enter Amount</Title>
			<Card>
				<Text style={{ color: colors.gray500, marginBottom: spacing.sm }}>
					Amount (GHS)
				</Text>
				<TextInput
					value={input}
					onChangeText={setInput}
					keyboardType="decimal-pad"
					placeholder="e.g., 100"
					placeholderTextColor={colors.gray300}
					style={{
						borderWidth: 1,
						borderColor: colors.gray200,
						borderRadius: radii.md,
						padding: spacing.md,
						fontSize: typography.body,
						backgroundColor: colors.gray50,
					}}
				/>
				{!isValid && input.length > 0 && (
					<ErrorText>Please enter a valid non-negative number.</ErrorText>
				)}
			</Card>

			<View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
				<View style={{ flex: 1 }}>
					<ThemedButton title="Back" variant="secondary" onPress={onBack} />
				</View>
				<View style={{ flex: 2 }}>
					<ThemedButton
						title={`Calculate VAT (${Math.round(VAT_RATE * 100)}%)`}
						onPress={() => {
							if (!isValid) return;
							const { vat, total } = calculateVat(amount);
							onCalculate({ baseAmount: amount, vat, total });
						}}
						disabled={!isValid}
					/>
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}