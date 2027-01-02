import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-DhwYtdE5.js";import{r,t as i}from"./icons-BFeWEJse.js";import{n as a,t as o}from"./iconControl-0lW6ScL8.js";import"./InputField-DTxPNeDs.js";import"./InputField.stories-BxQSRxAQ.js";function s({label:e,options:t,value:n,defaultValue:r,onChange:a,caption:o,icon:s=(0,l.jsx)(i,{name:`ic_expand_down`}),error:u=!1,disabled:d=!1,state:f,className:p,id:m,...h}){let g=(0,c.useId)(),_=m??g,v=o?_+`-caption`:void 0,[y,b]=(0,c.useState)(r??``),x=n??y,S=t.find(e=>e.value===x),C=f?!f.endsWith(`empty`):!!S,w=f?f===`error_filled`:u,T=f?f===`disabled_filled`:d,E=S?.label??(f&&C?t[0]?.label:void 0),D=[`uchi-field`,`uchi-field--primary`,`uchi-field--dropdown`,`uchi-field--with-icon`,C&&`is-floated`,w&&`is-error`,T&&`is-disabled`,f?.startsWith(`hover`)&&`is-hovered`,p].filter(Boolean).join(` `);return(0,l.jsxs)(`div`,{className:D,children:[(0,l.jsxs)(`div`,{className:`uchi-field__box`,children:[(0,l.jsxs)(`div`,{className:`uchi-field__text`,children:[(0,l.jsx)(`span`,{className:`uchi-field__label`,id:_+`-label`,children:e}),C&&(0,l.jsx)(`span`,{className:`uchi-field__value`,children:E})]}),(0,l.jsx)(`span`,{className:`uchi-field__tap`,"aria-hidden":`true`,children:s}),(0,l.jsxs)(`select`,{...h,id:_,className:`uchi-field__select`,value:x,disabled:T||!!f,"aria-labelledby":_+`-label`,"aria-invalid":w||void 0,"aria-describedby":v,onChange:e=>{n===void 0&&b(e.target.value),a?.(e.target.value)},children:[(0,l.jsx)(`option`,{value:``,disabled:!0,hidden:!0,children:e}),t.map(e=>(0,l.jsx)(`option`,{value:e.value,children:e.label},e.value))]})]}),o&&(0,l.jsx)(`div`,{className:`uchi-field__caption`,id:v,children:o})]})}var c,l;function u(){return(u=e((()=>{c=n(),r(),l=t()})))()}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),u(),d=t(),f=[`empty`,`hover_empty`,`filled`,`hover_filled`,`error_filled`,`disabled_filled`],p=[{value:`1`,label:`1 класс`},{value:`2`,label:`2 класс`},{value:`3`,label:`3 класс`},{value:`4`,label:`4 класс`}],m={title:`Компоненты/Dropdown`,id:`components-dropdown`,component:s,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Поле выбора, общее для приложения и веба: для всех продуктов, у которых нет своего дропдауна в продуктовом ките. В закрытом виде — то же поле, что Input field, на тех же токенах `input_primary_*`. Список открывается системным выбором (на телефоне — нативный пикер).\n\n**State.** `empty` — ничего не выбрано, подпись внутри. `filled` — выбрано, подпись сверху. `error_filled` и `disabled_filled` — свойства `error` и `disabled`. `state` нужен только для статичного показа.\n\n**Наведение** (`hover_empty`, `hover_filled`) — только веб: меняется фон, как у Input field.\n\nFigma: «🟢 Dropdown» → набор `Dropdown`. Спецификация — `components/dropdown/README.md`."}}},argTypes:{state:{control:`select`,options:[void 0,...f],description:"Figma `State` — только для статичного показа"},label:{control:`text`,description:"Figma `Label`"},caption:{control:`text`,description:"Figma `Caption` + `Show Caption`"},error:{control:`boolean`},disabled:{control:`boolean`},options:{control:!1},icon:o("Figma `Icon`. «нет» — стрелка `ic_expand_down` по умолчанию")},args:{label:`Класс`,caption:`Подсказка`,options:p,error:!1,disabled:!1}},h={name:`Песочница`,render:e=>(0,d.jsx)(`div`,{className:`if-wide`,children:(0,d.jsx)(s,{...e})})},g=[{value:`t`,label:`Текст`},{value:`1`,label:`1 класс`},{value:`2`,label:`2 класс`}],_={name:`Все состояния`,parameters:{controls:{disable:!0}},render:()=>(0,d.jsx)(`div`,{className:`if-wide`,style:{display:`flex`,flexDirection:`column`,gap:24},children:f.map(e=>(0,d.jsx)(s,{state:e.startsWith(`hover`)?e:void 0,label:`Подпись`,caption:`Подсказка`,options:g,defaultValue:e.endsWith(`empty`)?void 0:`t`,error:e===`error_filled`,disabled:e===`disabled_filled`},e))})},v=[`Playground`,`AllStates`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => (
    <div className="if-wide">
      <Dropdown {...args} />
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Живой дропдаун: нажми и выбери`,...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="if-wide" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {states.map((state) => (
        <Dropdown
          key={state}
          // наведение показано статично; остальные — живые
          state={state.startsWith('hover') ? state : undefined}
          label="Подпись"
          caption="Подсказка"
          options={gridOptions}
          defaultValue={state.endsWith('empty') ? undefined : 't'}
          error={state === 'error_filled'}
          disabled={state === 'disabled_filled'}
        />
      ))}
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Как набор в Figma. Дропдауны настоящие — можно выбирать`,..._.parameters?.docs?.description}}}})))()}y();export{_ as AllStates,h as Playground,v as __namedExportsOrder,m as default};