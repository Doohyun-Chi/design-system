/**
 * Internal helpers for rendering token documentation in Storybook.
 * Not part of the public package API.
 */
import {
  duration,
  easing,
  fontSize,
  fontWeight,
  palette,
  radius,
  semanticColors,
  shadow,
  space,
  textStyles,
  type ThemeName,
} from '../tokens/index.ts';
import { cssVar, cssVarName } from '../tokens/css.ts';

export function PaletteSwatches() {
  return (
    <>
      {Object.entries(palette).map(([hue, steps]) => (
        <section key={hue}>
          <h3 style={{ textTransform: 'capitalize' }}>{hue}</h3>
          <div className="ds-doc-grid">
            {Object.entries(steps).map(([step, value]) => (
              <div className="ds-doc-swatch" key={step}>
                <div className="ds-doc-swatch__chip" style={{ background: value }} />
                <div className="ds-doc-swatch__meta">
                  <strong>
                    {hue}.{step}
                  </strong>
                  <code>{value}</code>
                  <code>{cssVarName('palette', hue, step)}</code>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/** Renders every semantic color side-by-side in light and dark themes. */
export function SemanticColors() {
  const themes = Object.keys(semanticColors) as ThemeName[];
  const keys = Object.keys(semanticColors.light) as (keyof typeof semanticColors.light)[];
  return (
    <div className="ds-doc-themes">
      {themes.map((theme) => (
        <div className="ds-doc-theme" data-theme={theme} key={theme}>
          <h4>{theme}</h4>
          {keys.map((key) => (
            <div className="ds-doc-token-row" key={key}>
              <span style={{ background: cssVar('color', key) }} />
              <code style={{ color: 'inherit', background: 'none', border: 0 }}>{cssVarName('color', key)}</code>
              <span style={{ marginLeft: 'auto', opacity: 0.6 }}>{semanticColors[theme][key]}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TextStyles() {
  return (
    <table className="ds-doc-table">
      <thead>
        <tr>
          <th>Style</th>
          <th>Spec</th>
          <th>Sample</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(textStyles).map(([name, s]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td style={{ whiteSpace: 'nowrap', color: '#6b7280' }}>
              {fontSize[s.size]} / {s.weight} ({fontWeight[s.weight]})
            </td>
            <td
              style={{
                fontFamily: cssVar('font-family', 'sans'),
                fontSize: cssVar('text', name, 'size'),
                fontWeight: cssVar('text', name, 'weight'),
                lineHeight: cssVar('text', name, 'line-height'),
                letterSpacing: cssVar('text', name, 'letter-spacing'),
              }}
            >
              The quick brown fox
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SpaceScale() {
  return (
    <table className="ds-doc-table">
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
          <th style={{ width: '50%' }}>Preview</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(space).map(([k, v]) => (
          <tr key={k}>
            <td>
              <code>{cssVarName('space', k)}</code>
            </td>
            <td>
              {v} ({parseFloat(v) * 16}px)
            </td>
            <td>
              <div className="ds-doc-bar" style={{ width: cssVar('space', k) }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RadiusScale() {
  return (
    <div className="ds-doc-grid">
      {Object.entries(radius).map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
          <div className="ds-doc-box" style={{ borderRadius: cssVar('radius', k) }} />
          <code>{cssVarName('radius', k)}</code>
          <span style={{ fontSize: 12, color: '#6b7280' }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

export function ShadowScale() {
  return (
    <div className="ds-doc-grid" style={{ gap: 32, padding: 16 }}>
      {Object.keys(shadow).map((k) => (
        <div key={k} style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
          <div
            className="ds-doc-box"
            style={{ border: 0, borderRadius: cssVar('radius', 'md'), boxShadow: cssVar('shadow', k) }}
          />
          <code>{cssVarName('shadow', k)}</code>
        </div>
      ))}
    </div>
  );
}

export function MotionScale() {
  return (
    <table className="ds-doc-table">
      <thead>
        <tr>
          <th>Duration</th>
          <th>Easing</th>
          <th>Preview (hover)</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(duration).map(([d, dv]) => (
            <tr key={d}>
              <td>
                <code>{cssVarName('duration', d)}</code> {dv}
              </td>
              <td>
                <code>{cssVarName('easing', 'standard')}</code>
              </td>
              <td>
                <div className="ds-doc-motion-track">
                  <div
                    className="ds-doc-motion-dot"
                    style={{ transition: `transform ${cssVar('duration', d)} ${cssVar('easing', 'standard')}` }}
                  />
                </div>
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export function EasingList() {
  return (
    <table className="ds-doc-table">
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
          <th>Use for</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(easing).map(([k, v]) => (
          <tr key={k}>
            <td>
              <code>{cssVarName('easing', k)}</code>
            </td>
            <td>
              <code>{v}</code>
            </td>
            <td>
              {{ standard: 'Moving or resizing on screen', enter: 'Elements appearing', exit: 'Elements leaving' }[k]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
