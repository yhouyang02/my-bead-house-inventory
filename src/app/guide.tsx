import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Placeholder } from '@/components/ui/placeholder';
import { Screen } from '@/components/ui/screen';
import { Segmented } from '@/components/ui/segmented';
import { DICTIONARIES, useI18n, type Language } from '@/i18n';
import { appVersion, isUnversioned } from '@/lib/version';

const LANGUAGES: Language[] = ['zh', 'en'];

export default function GuideScreen() {
  const { t, lang, setLang } = useI18n();
  const g = t.guide;

  return (
    <Screen title={g.title} subtitle={g.subtitle}>
      <Card title={g.terms}>
        <ThemedText type="small">
          <ThemedText type="smallBold">{g.stockInTerm}</ThemedText>
          {g.stockInDesc}
        </ThemedText>
        <ThemedText type="small">
          <ThemedText type="smallBold">{g.stockOutTerm}</ThemedText>
          {g.stockOutDesc}
        </ThemedText>
        <ThemedText type="small">{g.unitNote}</ThemedText>
      </Card>

      <Card title={g.palettes}>
        <Placeholder text={g.palettesPlaceholder} milestone="M5 / M6" />
      </Card>

      <Card title={g.tutorial}>
        <Placeholder text={g.tutorialPlaceholder} milestone="M6" />
      </Card>

      <Card title={g.data}>
        <Placeholder text={g.dataPlaceholder} milestone="M5" />
      </Card>

      <Card title={g.language}>
        <Segmented
          value={lang}
          onChange={setLang}
          options={LANGUAGES.map((l) => ({ value: l, label: DICTIONARIES[l].languageName }))}
        />
      </Card>

      <ThemedText type="small" themeColor="textSecondary" style={{ textAlign: 'center' }}>
        {isUnversioned ? t.common.devBuild : t.common.version(appVersion)}
      </ThemedText>
    </Screen>
  );
}
