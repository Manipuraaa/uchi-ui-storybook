import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-CUSuhOsS.js";import{n,r}from"./icons-3CqqLXNo.js";import{n as i,t as a}from"./Button-BdagF8tw.js";import{n as o,t as s}from"./useSynced-P66FzrQG.js";function c({size:e=`s`,className:t,...r}){return(0,l.jsx)(n,{className:[`uchi-spinner`,`uchi-spinner--${e}`,t].filter(Boolean).join(` `),...r})}var l;function u(){return(u=e((()=>{r(),l=t()})))()}function d(e){let[t,n]=o(e.shown);return(0,f.jsxs)(`div`,{className:`sp-row`,children:[(0,f.jsx)(`div`,{style:{width:64,height:64,display:`grid`,placeItems:`center`},children:t&&(0,f.jsx)(c,{size:e.size,"aria-label":`Загрузка`,role:`img`})}),(0,f.jsx)(a,{size:`s`,variant:`secondary`,label:t?`Скрыть`:`Показать`,onClick:()=>n(!t)})]})}var f,p,m,h,g,_;function v(){return(v=e((()=>{u(),i(),s(),f=t(),p={title:`Компоненты/Spinner`,id:`components-spinner`,component:c,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Спиннер загрузки — дуга. Отдельно не используется и в Figma не публикуется (набор `.Spinner` скрыт): живёт внутри других компонентов — Button в состоянии loading, Modal alert.\n\n**Size** `s` — 24, `l` — 40 в мобилке и 64 в вебе. Цвет — токен `spinner_indicator` (`content_loading`): violet в светлой теме, белый в тёмной. Вращение — анимация кода, в ките не описывается.\n\nВ Button дуга другая: 20 в small, цвет кнопки (`currentColor`) — исключение кнопки, не вариант спиннера. Figma: «🟢 Spinner». Спецификация — `components/spinner/README.md`."}}},argTypes:{size:{control:`inline-radio`,options:[`s`,`l`],description:"Figma `Size`"}},args:{size:`s`}},m={name:`Песочница`,render:e=>(0,f.jsx)(d,{size:e.size,shown:!0})},h={name:`Все варианты`,render:()=>(0,f.jsx)(`div`,{className:`sp-grid`,children:[`s`,`l`].map(e=>(0,f.jsxs)(`div`,{className:`sp-row`,style:{flexDirection:`column`,alignItems:`flex-start`},children:[(0,f.jsx)(`h4`,{className:`text-caption`,children:`Size=${e}`}),(0,f.jsx)(c,{size:e})]},e))})},g={name:`Как в продукте`,render:()=>(0,f.jsxs)(`div`,{className:`sp-card`,children:[(0,f.jsx)(a,{size:`l`,variant:`primary`,label:`Отправить`,state:`loading`}),(0,f.jsx)(a,{size:`s`,variant:`secondary`,label:`Отправить`,state:`loading`})]})},_=[`Playground`,`AllVariants`,`InProduct`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ name: 'Песочница', render: (args) => <LiveSpinner size={args.size} shown /> }`,...m.parameters?.docs?.source},description:{story:`Меняй размер в панели или нажимай «Показать / Скрыть»`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="sp-grid">
      {(['s', 'l'] as const).map((size) => (
        <div key={size} className="sp-row" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <h4 className="text-caption">{\`Size=\${size}\`}</h4>
          <Spinner size={size} />
        </div>
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: размеры s и l`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: () => (
    <div className="sp-card">
      <Button size="l" variant="primary" label="Отправить" state="loading" />
      <Button size="s" variant="secondary" label="Отправить" state="loading" />
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`Как в продукте: спиннер живёт внутри кнопки в состоянии loading`,...g.parameters?.docs?.description}}}})))()}v();export{h as AllVariants,g as InProduct,m as Playground,_ as __namedExportsOrder,p as default};