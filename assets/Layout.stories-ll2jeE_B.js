import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-DYQltNk3.js";import{a as n,r,t as i}from"./tokens-CO0P3VR6.js";import"./foundations-andZq1Bl.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),a=t(),o={title:`Основа`,id:`foundations`,parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},interactions:{disable:!0}}},s={name:`Отступы`,render:()=>(0,a.jsx)(`div`,{className:`fd`,children:(0,a.jsx)(`table`,{className:`fd-table`,children:(0,a.jsx)(`tbody`,{children:i(`spacing`).map(e=>(0,a.jsxs)(`tr`,{children:[(0,a.jsxs)(`td`,{style:{width:200},children:[(0,a.jsx)(`div`,{className:`fd-name text-body-small-bold`,children:e.path}),(0,a.jsxs)(`div`,{className:`fd-code`,children:[`var(`,e.cssVar,`)`]})]}),(0,a.jsx)(`td`,{style:{width:80},className:`fd-code`,children:String(e.values.default)}),(0,a.jsx)(`td`,{children:(0,a.jsx)(`div`,{className:`fd-bar`,style:{width:`var(${e.cssVar})`}})}),(0,a.jsx)(`td`,{className:`fd-muted text-caption-regular`,children:e.description})]},e.path))})})})},c={name:`Радиусы`,render:()=>(0,a.jsx)(`div`,{className:`fd`,children:(0,a.jsx)(`table`,{className:`fd-table`,children:(0,a.jsx)(`tbody`,{children:i(`radius`).map(e=>(0,a.jsxs)(`tr`,{children:[(0,a.jsx)(`td`,{style:{width:96},children:(0,a.jsx)(`div`,{className:`fd-radius`,style:{borderRadius:`var(${e.cssVar})`}})}),(0,a.jsxs)(`td`,{style:{width:200},children:[(0,a.jsx)(`div`,{className:`fd-name text-body-small-bold`,children:e.path}),(0,a.jsxs)(`div`,{className:`fd-code`,children:[`var(`,e.cssVar,`)`]})]}),(0,a.jsx)(`td`,{className:`fd-muted text-caption-regular`,children:e.description})]},e.path))})})})},l={name:`Типографика`,render:()=>(0,a.jsxs)(`div`,{className:`fd`,children:[(0,a.jsx)(`p`,{className:`fd-lead text-body-regular`,children:`Текстовые стили кита. Размер и межстрочный интервал зависят от платформы — переключите её в панели сверху.`}),(0,a.jsx)(`table`,{className:`fd-table`,children:(0,a.jsx)(`tbody`,{children:n.map(e=>(0,a.jsxs)(`tr`,{children:[(0,a.jsxs)(`td`,{style:{width:220},children:[(0,a.jsx)(`div`,{className:`fd-name text-body-small-bold`,children:e.name}),(0,a.jsxs)(`div`,{className:`fd-code`,children:[`.`,e.className]})]}),(0,a.jsx)(`td`,{children:(0,a.jsx)(`span`,{className:e.className,children:`Съешь же ещё этих мягких французских булок`})})]},e.name))})})]})},u=[`Spacing`,`Radius`,`Typography`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Отступы',
  render: () => (
    <div className="fd">
      <table className="fd-table"><tbody>
        {byCollection('spacing').map((t) => (
          <tr key={t.path}>
            <td style={{ width: 200 }}><div className="fd-name text-body-small-bold">{t.path}</div><div className="fd-code">var({t.cssVar})</div></td>
            <td style={{ width: 80 }} className="fd-code">{String(t.values.default)}</td>
            <td><div className="fd-bar" style={{ width: \`var(\${t.cssVar})\` }} /></td>
            <td className="fd-muted text-caption-regular">{t.description}</td>
          </tr>
        ))}
      </tbody></table>
    </div>
  ),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Радиусы',
  render: () => (
    <div className="fd">
      <table className="fd-table"><tbody>
        {byCollection('radius').map((t) => (
          <tr key={t.path}>
            <td style={{ width: 96 }}><div className="fd-radius" style={{ borderRadius: \`var(\${t.cssVar})\` }} /></td>
            <td style={{ width: 200 }}><div className="fd-name text-body-small-bold">{t.path}</div><div className="fd-code">var({t.cssVar})</div></td>
            <td className="fd-muted text-caption-regular">{t.description}</td>
          </tr>
        ))}
      </tbody></table>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Типографика',
  render: () => (
    <div className="fd">
      <p className="fd-lead text-body-regular">Текстовые стили кита. Размер и межстрочный интервал зависят от платформы — переключите её в панели сверху.</p>
      <table className="fd-table"><tbody>
        {textStyles.map((s) => (
          <tr key={s.name}>
            <td style={{ width: 220 }}><div className="fd-name text-body-small-bold">{s.name}</div><div className="fd-code">.{s.className}</div></td>
            <td><span className={s.className}>Съешь же ещё этих мягких французских булок</span></td>
          </tr>
        ))}
      </tbody></table>
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Radius,s as Spacing,l as Typography,u as __namedExportsOrder,o as default};