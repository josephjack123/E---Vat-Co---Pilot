import React from 'react';
import { View, Text } from 'react-native';
import { Card, ThemedButton, Title } from '../components/Ui';
import { colors, spacing, typography } from '../theme';

function formatCurrency(value) {
	return `GHS ${value.toFixed(2)}`;
}

export default function ResultsScreen({ baseAmount, vatAmount, totalAmount, onCalculateAgain, onGoHome }) {
	return (
		<View style={{ flex: 1 }}>
			<Title>Your Results</Title>
			<Card>
				<Text style={{ color: colors.gray500 }}>Amount</Text>
				<Text style={{ fontSize: typography.subtitle, fontWeight: '600', marginBottom: spacing.sm }}>
					{formatCurrency(baseAmount)}
				</Text>

				<View style={{ height: 1, backgroundColor: colors.gray200, marginVertical: spacing.sm }} />

				<Text style={{ color: colors.gray500 }}>VAT (15%)</Text>
				<Text style={{ fontSize: typography.subtitle, fontWeight: '600', color: colors.green }}>
					{formatCurrency(vatAmount)}
				</Text>
			</Card>

			<Card backgroundColor={colors.gold}>
				<Text style={{ color: colors.black, fontWeight: '600' }}>Total</Text>
				<Text style={{ fontSize: 28, fontWeight: '800', color: colors.black }}>
					{formatCurrency(totalAmount)}
				</Text>
			</Card>

			<View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
				<View style={{ flex: 1 }}>
					<ThemedButton title="Calculate Again" onPress={onCalculateAgain} />
				</View>
				<View style={{ flex: 1 }}>
					<ThemedButton title="Home" variant="secondary" onPress={onGoHome} />
				</View>
			</View>
		</View>
	);
}