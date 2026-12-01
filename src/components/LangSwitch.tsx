import { LANGS } from '../content';
import { useRouter } from '../navigation/router';

export default function LangSwitch() {
  const { lang, setLang, t } = useRouter();
  return (
    <div className="lang-switch" role="group" aria-label={t.ui.language}>
      {LANGS.map((l, i) => (
        <span key={l} style={{ display: 'contents' }}>
          {i > 0 ? <span aria-hidden="true">/</span> : null}
          <button
            type="button"
            lang={l}
            aria-pressed={lang === l}
            aria-label={l === 'ca' ? t.ui.langCa : t.ui.langEs}
            onClick={() => lang !== l && setLang(l)}
          >
            {l === 'ca' ? 'CAT' : 'ES'}
          </button>
        </span>
      ))}
    </div>
  );
}
