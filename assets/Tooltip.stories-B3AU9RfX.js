import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-DhwYtdE5.js";import{n as r,t as i}from"./AdvTag-xe1rd9TB.js";import{n as a,t as o}from"./Button-C1L28Z1J.js";function s({arrowPosition:e=`top_left`,showArrow:t=!0,title:n,description:r,buttonLabel:i,onButtonClick:a,className:s,...l}){let[u,d]=e.split(`_`),f=n!=null||r!=null,p=i!=null;return(0,c.jsxs)(`div`,{role:p?`group`:`tooltip`,...l,className:[`uchi-tooltip`,`uchi-tooltip--${u}`,`uchi-tooltip--align-${d}`,s].filter(Boolean).join(` `),children:[t&&(0,c.jsx)(`span`,{className:`uchi-tooltip__arrow`,"aria-hidden":!0}),(0,c.jsxs)(`div`,{className:`uchi-tooltip__body`,children:[f&&(0,c.jsxs)(`div`,{className:`uchi-tooltip__text`,children:[n!=null&&(0,c.jsx)(`div`,{className:`uchi-tooltip__title text-body-small-bold`,children:n}),r!=null&&(0,c.jsx)(`div`,{className:`uchi-tooltip__description text-caption-small-regular`,children:r})]}),p&&(0,c.jsx)(`div`,{className:`uchi-tooltip__button`,children:(0,c.jsx)(o,{size:`s`,variant:`primary`,label:i,onClick:a})})]})]})}var c;function l(){return(l=e((()=>{a(),c=t()})))()}function u(e){let[t,n]=(0,f.useState)(!0),[r,i]=(e.arrowPosition??`top_left`).split(`_`);return(0,p.jsxs)(`div`,{className:`tt-live tt-live--${r} tt-live--align-${i}`,children:[(0,p.jsx)(o,{className:`tt-trigger`,size:`m`,variant:`secondary`,label:`Подсказка`,"aria-expanded":t,onClick:()=>n(!t)}),t&&(0,p.jsx)(s,{...e,title:e.title||void 0,description:e.description||void 0,buttonLabel:e.buttonLabel||void 0,onButtonClick:()=>n(!1)})]})}function d(){let[e,t]=(0,f.useState)(!0);return(0,p.jsxs)(`div`,{className:`tt-banner`,children:[(0,p.jsx)(i,{"aria-expanded":e,onClick:()=>t(!e)}),e&&(0,p.jsx)(s,{arrowPosition:`top_right`,description:`ООО «Пример»
ИНН 0000000000
erid: пример`})]})}var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=n(),l(),a(),r(),p=t(),m=[`top_left`,`top_center`,`top_right`,`right_top`,`right_center`,`right_bottom`,`bottom_left`,`bottom_center`,`bottom_right`,`left_top`,`left_center`,`left_bottom`],h={title:`Компоненты/Tooltip`,id:`components-tooltip`,component:s,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:`Тултип — короткая подсказка рядом с элементом: заголовок, описание и кнопка. Каждую часть можно не показывать.

**arrowPosition** — где стрелка. Первое слово — с какой стороны тултипа она выступает, второе — место вдоль этой стороны. **Это не \`placement\` из веб-библиотек:** там называют сторону, с которой стоит сам тултип. \`top_left\` — стрелка сверху, тултип стоит под элементом.

**Где стоит и когда открывается**, решает экран: компонент рисует только сам тултип.

**Платформы:** в коде есть в вебе. Для iOS и Android вид готов, компонента пока нет. Текст, кнопку и отступы вокруг неё меняет платформа.

**Цвет** контрастный экрану: тёмный в светлой теме, светлый в тёмной.

Figma: «🟣 Tooltip». Спецификация — \`components/tooltip/README.md\`.`}}},argTypes:{arrowPosition:{control:`select`,options:m,description:"Figma `Arrow Position` — сторона стрелки и место вдоль неё"},showArrow:{control:`boolean`,description:"Figma `Show Arrow`"},title:{control:`text`,description:"Figma `Title`; пусто — `Show Title` выключен"},description:{control:`text`,description:"Figma `Description`; пусто — `Show Description` выключен"},buttonLabel:{control:`text`,description:"Текст кнопки; пусто — `Show Button` выключен"},onButtonClick:{control:!1}},args:{arrowPosition:`top_left`,showArrow:!0,title:`Заголовок`,description:`Короткое описание`,buttonLabel:`Понятно`}},g={name:`Песочница`,render:e=>(0,p.jsx)(u,{...e})},_={name:`Все варианты`,render:()=>(0,p.jsx)(`div`,{className:`tt-grid`,children:m.map(e=>(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h4`,{className:`text-caption-regular`,children:e}),(0,p.jsx)(s,{arrowPosition:e,title:`Title`,description:`Small tooltip`,buttonLabel:`Кнопка`})]},e))})},v={name:`Части`,render:()=>(0,p.jsxs)(`div`,{className:`tt-row`,children:[(0,p.jsx)(s,{title:`Количество заданий`,description:`Сколько решил правильно`}),(0,p.jsx)(s,{title:`Только заголовок`}),(0,p.jsx)(s,{description:`Только описание`}),(0,p.jsx)(s,{showArrow:!1,title:`Без стрелки`,description:`Show Arrow выключен`})]})},y={name:`Как в продукте`,render:()=>(0,p.jsx)(d,{})},b=[`Playground`,`AllVariants`,`Parts`,`InProduct`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ name: 'Песочница', render: (args) => <LiveTooltip {...args} /> }`,...g.parameters?.docs?.source},description:{story:`Меняй свойства в панели. «Подсказка» открывает и закрывает тултип, «Понятно» — закрывает`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="tt-grid">
      {positions.map((p) => (
        <div key={p}>
          <h4 className="text-caption-regular">{p}</h4>
          <Tooltip arrowPosition={p} title="Title" description="Small tooltip" buttonLabel="Кнопка" />
        </div>
      ))}
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: все 12 значений Arrow Position, ширина 224, как у мастера`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Части',
  render: () => (
    <div className="tt-row">
      <Tooltip title="Количество заданий" description="Сколько решил правильно" />
      <Tooltip title="Только заголовок" />
      <Tooltip description="Только описание" />
      <Tooltip showArrow={false} title="Без стрелки" description="Show Arrow выключен" />
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:`Части можно не показывать. Ширина — по содержимому`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ name: 'Как в продукте', render: () => <AdvExample /> }`,...y.parameters?.docs?.source},description:{story:`Данные рекламодателя по нажатию на рекламный тег — так в вебе`,...y.parameters?.docs?.description}}}})))()}x();export{_ as AllVariants,y as InProduct,v as Parts,g as Playground,b as __namedExportsOrder,h as default};