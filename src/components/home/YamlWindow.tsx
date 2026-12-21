import { useState } from 'react';
import CopyButton from '../CopyButton';
import { YAML_PRESETS } from './yamlPresets';
import { tokenizeYaml } from './yamlTokens';
import { useTablist } from './useTablist';

export default function YamlWindow() {
  const [active, setActive] = useState(0);
  const preset = YAML_PRESETS[active];
  const { register, onKeyDown } = useTablist(YAML_PRESETS.length, 'horizontal', setActive);
  const lines = tokenizeYaml(preset.code);

  return (
    <div className="yaml-window" aria-label="Interactive ReadonlyREST YAML configuration examples">
      <div className="yaml-topbar">
        <div className="yaml-file">
          <span className="window-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </span>
          <span>{preset.filename}</span>
        </div>
        <CopyButton text={preset.code} label="Copy YAML">Copy YAML</CopyButton>
      </div>

      <div className="yaml-tabs" role="tablist" aria-label="YAML configuration examples">
        {YAML_PRESETS.map((p, i) => (
          <button
            key={p.id}
            ref={register(i)}
            type="button"
            className={i === active ? 'yaml-tab active' : 'yaml-tab'}
            id={`tab-yaml-${p.id}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="panel-yaml"
            tabIndex={i === active ? 0 : -1}
            onClick={() => { setActive(i); }}
            onKeyDown={(e) => { onKeyDown(e, i); }}
          >
            {p.tabLabel}
          </button>
        ))}
      </div>

      <div className="yaml-body" id="panel-yaml" role="tabpanel" aria-labelledby={`tab-yaml-${preset.id}`}>
        <pre className="yaml-code">
          {lines.map((tokens, li) => (
            <span key={li}>
              {tokens.map((t, ti) =>
                t.kind === 'plain' ? t.text : <span key={ti} className={`y-${t.kind}`}>{t.text}</span>,
              )}
              {li < lines.length - 1 ? '\n' : ''}
            </span>
          ))}
        </pre>
      </div>

      <div className="yaml-foot">
        <span><strong>Live reload:</strong> Edit in Kibana or via REST API, no cluster restarts.</span>
        <a href={preset.docHref} target="_blank" rel="noopener noreferrer">{preset.docText}</a>
      </div>
    </div>
  );
}
