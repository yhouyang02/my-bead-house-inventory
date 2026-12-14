import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Placeholder } from '@/components/ui/placeholder';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useI18n } from '@/i18n';

export default function DashboardScreen() {
  const { t } = useI18n();
  const d = t.dashboard;
  const stats = [d.stats.totalBags, d.stats.zeroStockCodes, d.stats.monthIn, d.stats.monthOut];

  return (
    <Screen title={d.title} subtitle={d.subtitle}>
      <Placeholder text={d.switchPlaceholder} milestone="M4" />

      <View style={styles.grid}>
        {stats.map((label) => (
          <Card key={label} style={styles.stat}>
            <ThemedText type="small" themeColor="textSecondary">
              {label}
            </ThemedText>
            <ThemedText type="number">—</ThemedText>
          </Card>
        ))}
      </View>

      <Card title={d.distribution}>
        <Placeholder text={d.distributionPlaceholder} milestone="M4" />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  stat: { flexBasis: '45%', flexGrow: 1 },
});
