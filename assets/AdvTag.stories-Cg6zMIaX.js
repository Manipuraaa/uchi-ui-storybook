import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-BvSmDjok.js";import{n as r,t as i}from"./AdvTag-BLVSwEJb.js";function a(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(`div`,{className:`advt-col`,children:[(0,s.jsx)(`div`,{className:`advt-banner advt-banner--wide`,style:{background:`var(--palette-violet-majorelle-blue)`},children:(0,s.jsx)(i,{"aria-expanded":e,onClick:()=>t(!e)})}),(0,s.jsx)(`p`,{className:`advt-info text-body-small-regular`,children:e?`Рекламодатель: ООО «Пример», ИНН и erid`:`Нажми на тег — появятся данные рекламодателя`})]})}var o,s,c,l,u,d,f;function p(){return(p=e((()=>{o=n(),r(),s=t(),c=[[`белая`,`var(--palette-neutral-white)`],[`бирюзовая`,`var(--palette-blue-robin-egg-blue)`],[`фиолетовая`,`var(--palette-violet-majorelle-blue)`],[`тёмная`,`var(--palette-neutral-space-cadet)`]],l={title:`Компоненты/Adv tag`,id:`components-adv-tag`,component:i,tags:[`autodocs`],parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:`Рекламный тег — пометка «Реклама» на рекламном баннере. Ставится справа сверху на картинке.

**По нажатию** показывает данные рекламодателя: в приложении — боттом-шит, в вебе — тултип. Что открыть, решает экран: компонент отдаёт \`onClick\`. Область нажатия — 44 px по высоте, больше самого тега.

**Свойств нет**, текст всегда один. Размер текста меняет платформа: тег 18 px в мобилке, 20 px в вебе.

**Цвет** одинаковый в обеих темах: тег лежит на картинке, а она от темы не зависит. Фон — \`adv_tag_background\`, текст и иконка — \`adv_tag_content\`.

**Блюр фона:** на iOS и в вебе есть, на Android нет.

Figma: «🟣 Adv tag». Спецификация — \`components/adv-tag/README.md\` в репозитории.`}}}},u={name:`Песочница`,render:()=>(0,s.jsx)(a,{})},d={name:`На разных картинках`,render:()=>(0,s.jsx)(`div`,{className:`advt-grid`,children:c.map(([e,t])=>(0,s.jsx)(`div`,{className:`advt-banner`,style:{background:t},children:(0,s.jsx)(i,{})},e))})},f=[`Playground`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ name: 'Песочница', render: () => <LiveBanner /> }`,...u.parameters?.docs?.source},description:{story:`Нажми на тег. В продукте вместо текста откроется боттом-шит или тултип`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: тег на картинках разного цвета`,...d.parameters?.docs?.description}}}})))()}p();export{d as AllVariants,u as Playground,f as __namedExportsOrder,l as default};