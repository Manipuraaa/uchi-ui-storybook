import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-CtlHuJeJ.js";import{n,t as r}from"./Button-DRhNMsRB.js";import{n as i,t as a}from"./useSynced-C0BMHssj.js";function o({count:e,active:t,platform:n=`android`,className:r,...i}){let a=Math.max(0,Math.trunc(e)),o=Array.from({length:a},(e,t)=>t+1),l=(0,c.jsx)(`span`,{className:`uchi-slider-switcher__row`,children:o.map(e=>(0,c.jsx)(s,{checked:e===t},e))});return(0,c.jsx)(`div`,{role:`group`,"aria-label":`Страница ${t} из ${a}`,className:[`uchi-slider-switcher`,r].filter(Boolean).join(` `),...i,children:n===`ios`?(0,c.jsx)(`span`,{className:`uchi-slider-switcher__bg`,children:l}):l})}function s({checked:e=!1,className:t,...n}){return(0,c.jsx)(`span`,{className:[`uchi-page-indicator`,e&&`uchi-page-indicator--checked`,t].filter(Boolean).join(` `),...n})}var c;function l(){return(l=e((()=>{c=t()})))()}function u(e){let[t,n]=i(e.active);return(0,d.jsxs)(`div`,{className:`ss-row`,children:[(0,d.jsx)(o,{...e,active:t}),(0,d.jsx)(r,{size:`s`,variant:`secondary`,label:`Дальше`,onClick:()=>n(t>=e.count?1:t+1)})]})}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{l(),n(),a(),d=t(),f=[`ios`,`android`,`web`],p={title:`Компоненты/Slider switcher`,id:`components-slider-switcher`,component:o,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:`Пагинация — точки под слайдером/каруселью баннеров, показывают, сколько экранов и какой сейчас выбран.

Имя в Figma («switcher») сбивает с толку — это не контрол-переключатель, но менять не стали.

**platform** \`ios\` — точки на полупрозрачной подложке (на самом iOS подложка — нативный блюр, здесь не воспроизводится), \`android\` / \`web\` — без подложки.

**count** / **active** — число точек и номер активной (1…count). В Figma набор показывает фиксированный пример на 3 точки — ограничение витрины, здесь число произвольное.

Figma: «🟢 Slider switcher». Спецификация — \`components/slider-switcher/README.md\`.`}}},argTypes:{count:{control:{type:`number`,min:1,max:10},description:`Сколько точек`},active:{control:{type:`number`,min:1},description:"Figma `Active` — номер активной точки"},platform:{control:`inline-radio`,options:f,description:`iOS — с подложкой, android/web — без`}},args:{count:3,active:1,platform:`android`}},m={name:`Песочница`,render:e=>(0,d.jsx)(u,{...e})},h={name:`Все варианты`,render:()=>(0,d.jsx)(`div`,{className:`ss-grid`,children:f.map(e=>(0,d.jsx)(`div`,{style:{display:`contents`},children:[1,2,3].map(t=>(0,d.jsxs)(`div`,{className:`ss-cell`,children:[(0,d.jsx)(`h4`,{className:`text-caption`,children:`${e} · Active=${t}`}),(0,d.jsx)(o,{count:3,active:t,platform:e})]},e+t))},e))})},g={name:`Точка (.page)`,render:()=>(0,d.jsxs)(`div`,{className:`ss-row`,style:{gap:24},children:[(0,d.jsx)(s,{}),(0,d.jsx)(s,{checked:!0})]})},_={name:`Как в продукте`,render:()=>(0,d.jsxs)(`div`,{className:`ss-banner`,"data-theme":`dark`,children:[(0,d.jsx)(`div`,{className:`ss-banner__image`}),(0,d.jsx)(`div`,{className:`ss-banner__dots`,children:(0,d.jsx)(o,{count:4,active:2,platform:`ios`})})]})},v=[`Playground`,`AllVariants`,`Dot`,`InProduct`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ name: 'Песочница', render: (args) => <LiveSwitcher {...args} /> }`,...m.parameters?.docs?.source},description:{story:`Меняй свойства в панели или нажимай «Дальше»`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="ss-grid">
      {platforms.map((platform) => (
        <div key={platform} style={{ display: 'contents' }}>
          {[1, 2, 3].map((active) => (
            <div key={platform + active} className="ss-cell">
              <h4 className="text-caption">{\`\${platform} · Active=\${active}\`}</h4>
              <SliderSwitcher count={3} active={active} platform={platform} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: три платформы × Active 1/2/3`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Точка (.page)',
  render: () => (
    <div className="ss-row" style={{ gap: 24 }}>
      <PageIndicator />
      <PageIndicator checked />
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:"Часть: сама точка (`.page` в Figma) — обычная и активная",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: () => (
    <div className="ss-banner" data-theme="dark">
      <div className="ss-banner__image" />
      <div className="ss-banner__dots">
        <SliderSwitcher count={4} active={2} platform="ios" />
      </div>
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Как в продукте: баннер-слайдер с пагинацией снизу.
Баннер — всегда цветная картинка, не зависит от темы приложения, поэтому точки — как на тёмном фоне
(\`data-theme="dark"\` на обёртке) независимо от переключателя темы страницы.`,..._.parameters?.docs?.description}}}})))()}y();export{h as AllVariants,g as Dot,_ as InProduct,m as Playground,v as __namedExportsOrder,p as default};