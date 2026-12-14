import { Card } from '@/components/ui/card';
import { Placeholder } from '@/components/ui/placeholder';
import { Screen } from '@/components/ui/screen';
import { useI18n } from '@/i18n';

export default function StockScreen() {
  const { t } = useI18n();
  const s = t.stock;

  return (
    <Screen title={s.title} subtitle={s.subtitle}>
      <Card title={s.query}>
        <Placeholder text={s.queryPlaceholder} milestone="M3" />
      </Card>
      <Card title={s.change}>
        <Placeholder text={s.changePlaceholder} milestone="M3" />
      </Card>
    </Screen>
  );
}
