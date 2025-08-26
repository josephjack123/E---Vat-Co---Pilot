import React from 'react';
import { View, Text } from 'react-native';
import { Card, ThemedButton, Title, Subtitle } from '../components/Ui';
import { colors, spacing } from '../theme';

export default function HomeScreen({ onGetStarted }) {
	return (
		<View style={{ flex: 1, justifyContent: 'center' }}>
			<Card backgroundColor={colors.gold}>
				<Title>E-VAT Co-Pilot</Title>
				<Subtitle color={colors.black}>Smart VAT Calculator (Ghana)</Subtitle>
				<Text style={{ marginTop: spacing.md, color: colors.black }}>
					Quickly compute 15% VAT and totals. Works offline.
				</Text>
			</Card>
			<ThemedButton title="Get Started" onPress={onGetStarted} />
			<Text style={{ textAlign: 'center', marginTop: spacing.md, color: colors.gray500 }}>
				Phase 1 — Calculator only. More features coming soon.
			</Text>
		</View>
	);
}