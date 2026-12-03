import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-B0NtX1oU.js";import{i as n,n as r,r as i,t as a}from"./tokens-C5pef-Q3.js";import"./foundations-8GqH3Ety.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{i(),o=t(),s=({collection:e})=>{let t=r(a(e),1);return(0,o.jsx)(`div`,{className:`fd`,children:[...t].map(([e,t])=>(0,o.jsxs)(`section`,{children:[(0,o.jsx)(`h2`,{className:`text-h3-bold`,children:e}),(0,o.jsxs)(`table`,{className:`fd-table`,children:[(0,o.jsx)(`thead`,{children:(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`th`,{}),(0,o.jsx)(`th`,{children:`Токен`}),(0,o.jsx)(`th`,{children:`Светлая`}),(0,o.jsx)(`th`,{children:`Тёмная`}),(0,o.jsx)(`th`,{children:`Для чего`})]})}),(0,o.jsx)(`tbody`,{children:t.map(e=>(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`td`,{children:(0,o.jsx)(`div`,{className:`fd-swatch`,children:(0,o.jsx)(`i`,{style:{background:`var(${e.cssVar})`}})})}),(0,o.jsxs)(`td`,{children:[(0,o.jsxs)(`div`,{className:`fd-name text-body-small-bold`,children:[e.path.split(`.`).pop(),e.hiddenFromPublishing&&(0,o.jsx)(`span`,{className:`fd-badge`,children:`скрыт в Figma`}),e.status&&e.status!==`ready`&&(0,o.jsx)(`span`,{className:`fd-badge`,children:e.status})]}),(0,o.jsxs)(`div`,{className:`fd-code`,children:[`var(`,e.cssVar,`)`]})]}),(0,o.jsx)(`td`,{className:`fd-code`,children:n(e.values.light)}),(0,o.jsx)(`td`,{className:`fd-code`,children:n(e.values.dark)}),(0,o.jsx)(`td`,{className:`fd-muted text-caption-regular`,children:e.description})]},e.path))})]})]},e))})},c={title:`Основа/Цвета`,id:`foundations-colors`,parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},interactions:{disable:!0}}},l={name:`colors — смысловые`,render:()=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`p`,{className:`fd-lead text-body-regular`,children:`Цвета по смыслу. Дизайнеры красят макеты отсюда, компоненты ссылаются сюда. Переключите тему в панели сверху.`}),(0,o.jsx)(s,{collection:`colors`})]})},u={name:`components — компонентные`,render:()=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`p`,{className:`fd-lead text-body-regular`,children:`Цвет каждой части компонента. Ссылаются на colors; исключения на палитре — только для цветов, одинаковых в обеих темах.`}),(0,o.jsx)(s,{collection:`components`})]})},d=[`Smysl`,`Komponenty`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'colors — смысловые',
  render: () => (
    <>
      <p className="fd-lead text-body-regular">Цвета по смыслу. Дизайнеры красят макеты отсюда, компоненты ссылаются сюда. Переключите тему в панели сверху.</p>
      <ColorTable collection="colors" />
    </>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'components — компонентные',
  render: () => (
    <>
      <p className="fd-lead text-body-regular">Цвет каждой части компонента. Ссылаются на colors; исключения на палитре — только для цветов, одинаковых в обеих темах.</p>
      <ColorTable collection="components" />
    </>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Komponenty,l as Smysl,d as __namedExportsOrder,c as default};