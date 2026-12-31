import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-BEisWYmC.js";import{r,t as i}from"./icons-DHEVoxYS.js";function a({className:e,...t}){return(0,o.jsxs)(`button`,{type:`button`,className:[`uchi-adv-tag text-caption-small-regular`,e].filter(Boolean).join(` `),...t,children:[(0,o.jsx)(`span`,{children:`Реклама`}),(0,o.jsx)(`span`,{className:`uchi-adv-tag__icon`,"aria-hidden":!0,children:(0,o.jsx)(i,{name:`ic_more`,size:12})})]})}var o;function s(){return(s=e((()=>{r(),o=t()})))()}function c(){let[e,t]=(0,l.useState)(!1);return(0,u.jsxs)(`div`,{className:`advt-col`,children:[(0,u.jsx)(`div`,{className:`advt-banner advt-banner--wide`,style:{background:`var(--palette-violet-majorelle-blue)`},children:(0,u.jsx)(a,{"aria-expanded":e,onClick:()=>t(!e)})}),(0,u.jsx)(`p`,{className:`advt-info text-body-small-regular`,children:e?`Рекламодатель: ООО «Пример», ИНН и erid`:`Нажми на тег — появятся данные рекламодателя`})]})}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{l=n(),s(),u=t(),d=[[`белая`,`var(--palette-neutral-white)`],[`бирюзовая`,`var(--palette-blue-robin-egg-blue)`],[`фиолетовая`,`var(--palette-violet-majorelle-blue)`],[`тёмная`,`var(--palette-neutral-space-cadet)`]],f={title:`Компоненты/Adv tag`,id:`components-adv-tag`,component:a,tags:[`autodocs`],parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:`Рекламный тег — пометка «Реклама» на рекламном баннере. Ставится справа сверху на картинке.

**По нажатию** показывает данные рекламодателя: в приложении — боттом-шит, в вебе — тултип. Что открыть, решает экран: компонент отдаёт \`onClick\`. Область нажатия — 44 px по высоте, больше самого тега.

**Свойств нет**, текст всегда один. Размер текста меняет платформа: тег 18 px в мобилке, 20 px в вебе.

**Цвет** одинаковый в обеих темах: тег лежит на картинке, а она от темы не зависит. Фон — \`adv_tag_background\`, текст и иконка — \`adv_tag_content\`.

**Блюр фона:** на iOS и в вебе есть, на Android нет.

Figma: «🟣 Adv tag». Спецификация — \`components/adv-tag/README.md\` в репозитории.`}}}},p={name:`Песочница`,render:()=>(0,u.jsx)(c,{})},m={name:`На разных картинках`,render:()=>(0,u.jsx)(`div`,{className:`advt-grid`,children:d.map(([e,t])=>(0,u.jsx)(`div`,{className:`advt-banner`,style:{background:t},children:(0,u.jsx)(a,{})},e))})},h=[`Playground`,`AllVariants`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ name: 'Песочница', render: () => <LiveBanner /> }`,...p.parameters?.docs?.source},description:{story:`Нажми на тег. В продукте вместо текста откроется боттом-шит или тултип`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'На разных картинках',
  render: () => (
    <div className="advt-grid">
      {pictures.map(([name, color]) => (
        <div key={name} className="advt-banner" style={{ background: color }}>
          <AdvTag />
        </div>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: тег на картинках разного цвета`,...m.parameters?.docs?.description}}}})))()}g();export{m as AllVariants,p as Playground,h as __namedExportsOrder,f as default};