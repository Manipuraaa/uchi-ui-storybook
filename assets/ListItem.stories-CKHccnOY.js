import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-C_9HN3A-.js";import{r,t as i}from"./icons-C7Fl-bMN.js";import{n as a,t as o}from"./useSynced-KKm_QrGy.js";function s({state:e=`default`,checked:t=`no`,onChange:n,className:r,...a}){return(0,l.jsxs)(`span`,{className:[`uchi-control`,`uchi-checkbox`,`uchi-control--${t}`,e===`disabled`&&`uchi-control--disabled`,r].filter(Boolean).join(` `),children:[(0,l.jsx)(`input`,{type:`checkbox`,className:`uchi-control__input`,checked:t===`yes`,ref:e=>{e&&(e.indeterminate=t===`indeterminate`)},"aria-checked":t===`indeterminate`?`mixed`:t===`yes`,disabled:e===`disabled`,onChange:()=>n?.(t===`yes`?`no`:`yes`),...a}),(0,l.jsxs)(`span`,{className:`uchi-checkbox__box`,"aria-hidden":!0,children:[t===`yes`&&(0,l.jsx)(i,{name:`ic_done`,size:24}),t===`indeterminate`&&(0,l.jsx)(`span`,{className:`uchi-checkbox__bar`})]})]})}function c({state:e=`default`,checked:t=`no`,onChange:n,className:r,...i}){return(0,l.jsxs)(`span`,{className:[`uchi-control`,`uchi-radio`,`uchi-control--${t}`,e===`disabled`&&`uchi-control--disabled`,r].filter(Boolean).join(` `),children:[(0,l.jsx)(`input`,{type:`radio`,className:`uchi-control__input`,checked:t===`yes`,disabled:e===`disabled`,onChange:()=>n?.(`yes`),...i}),(0,l.jsx)(`span`,{className:`uchi-radio__ring`,"aria-hidden":!0})]})}var l;function u(){return(u=e((()=>{r(),l=t()})))()}function d({title:e,description:t}){return(0,g.jsxs)(`span`,{className:`uchi-list-item__text`,children:[(0,g.jsx)(`span`,{className:`uchi-list-item__title`,children:e}),t&&(0,g.jsx)(`span`,{className:`uchi-list-item__description`,children:t})]})}function f({control:e,disabled:t,children:n,className:r,...i}){return(0,g.jsxs)(e?`label`:`div`,{className:[`uchi-list-item`,e&&`uchi-list-item--control`,t&&`uchi-list-item--disabled`,r].filter(Boolean).join(` `),...i,children:[e,n]})}function p({title:e,description:t,...n}){return(0,g.jsx)(f,{...n,children:(0,g.jsx)(d,{title:e,description:t})})}function m({title:e,description:t,checked:n=`no`,state:r=`default`,onChange:i,name:a,...o}){return(0,g.jsx)(f,{control:(0,g.jsx)(s,{checked:n,state:r,onChange:i,name:a}),disabled:r===`disabled`,...o,children:(0,g.jsx)(d,{title:e,description:t})})}function h({title:e,description:t,checked:n=`no`,state:r=`default`,onChange:i,name:a,value:o,...s}){return(0,g.jsx)(f,{control:(0,g.jsx)(c,{checked:n,state:r,onChange:i,name:a,value:o}),disabled:r===`disabled`,...s,children:(0,g.jsx)(d,{title:e,description:t})})}var g;function _(){return(_=e((()=>{u(),g=t()})))()}function v({checked:e=`no`,...t}){let[n,r]=a(e);return(0,x.jsx)(m,{...t,checked:n,onChange:r})}function y({state:e}){let[t,n]=(0,b.useState)(`yes`);return(0,x.jsxs)(`div`,{className:`li-panel`,children:[(0,x.jsxs)(`h4`,{className:`text-caption-bold`,children:[`State = `,e]}),C.flatMap(r=>[!1,!0].map(i=>{let a=r+(i?`-d`:``);return(0,x.jsx)(h,{name:`rp-${e}`,value:a,state:e,checked:t===a||t===`yes`&&r===`yes`&&!i?`yes`:`no`,onChange:()=>n(a),title:`Checked = ${r}`,description:i?`Подпись`:void 0},a)}))]})}var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{b=n(),_(),u(),o(),x=t(),S=[`no`,`yes`,`indeterminate`],C=[`no`,`yes`],w=[`default`,`disabled`],T={title:`Компоненты/List item`,id:`components-list-item`,component:m,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Строка списка. Три компонента, как в Figma: `ListItem` (List item / Default) — просто текст, `ListItemCheckbox` — с чекбоксом, выбор нескольких, `ListItemRadio` — с радиокнопкой, выбор одного из группы. Нажимается вся строка.\n\n**Checked** `no` / `yes`, у чекбокса ещё `indeterminate` — частично выбран (у родительского пункта, когда выбрана часть вложенных). **State** `default` / `disabled` — независимо от выбранности.\n\n**Title** — основной текст, **Description** — подпись под ним (не задана — не показывается). Размер текста зависит от платформы: мобилка 15/18 и 13/14, веб 18/24 и 14/20 — переключи «Платформа» в панели сверху.\n\nСтрока идёт от края до края экрана, поля внутри; не шире 640 (`content_max_width_full`).\n\nFigma: «🟢 List item (default, checkbox, radio)». Спецификация — `components/controls/README.md`."}}},argTypes:{title:{control:`text`,description:"Figma `Title`"},description:{control:`text`,description:"Figma `Description` + `Show Description`"},checked:{control:`inline-radio`,options:S,description:"Figma `Checked`"},state:{control:`inline-radio`,options:w,description:"Figma `State`"}},args:{title:`Основной текст`,description:``,checked:`no`,state:`default`}},E={name:`Песочница`,render:e=>(0,x.jsx)(`div`,{className:`li-list`,children:(0,x.jsx)(v,{...e,description:e.description||void 0})})},D={name:`Все состояния`,render:()=>(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`li-sec`,children:[(0,x.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Checkbox`}),(0,x.jsx)(`div`,{className:`li-cols`,children:w.map(e=>(0,x.jsxs)(`div`,{className:`li-panel`,children:[(0,x.jsxs)(`h4`,{className:`text-caption-bold`,children:[`State = `,e]}),S.flatMap(t=>[!1,!0].map(n=>(0,x.jsx)(v,{state:e,checked:t,title:`Checked = ${t}`,description:n?`Подпись`:void 0},t+n)))]},e))})]}),(0,x.jsxs)(`div`,{className:`li-sec`,children:[(0,x.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Radio`}),(0,x.jsx)(`div`,{className:`li-cols`,children:w.map(e=>(0,x.jsx)(y,{state:e},e))})]}),(0,x.jsxs)(`div`,{className:`li-sec`,children:[(0,x.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Default`}),(0,x.jsxs)(`div`,{className:`li-panel`,children:[(0,x.jsx)(p,{title:`Без подписи`}),(0,x.jsx)(p,{title:`С подписью`,description:`Подпись`})]})]})]})},O={name:`Как в продукте`,render:()=>{let e=[`Каждый день`,`Раз в неделю`,`Никогда`],[t,n]=(0,b.useState)(e[1]),r=[`Математика`,`Русский язык`,`Окружающий мир`],[i,a]=(0,b.useState)([`Математика`]),o=i.length===0?`no`:i.length===r.length?`yes`:`indeterminate`;return(0,x.jsxs)(`div`,{className:`li-cols`,children:[(0,x.jsxs)(`div`,{className:`li-panel`,children:[(0,x.jsx)(`h4`,{className:`text-caption-bold`,children:`Выбор одного`}),e.map(e=>(0,x.jsx)(h,{name:`freq`,value:e,title:e,checked:t===e?`yes`:`no`,onChange:()=>n(e)},e))]}),(0,x.jsxs)(`div`,{className:`li-panel`,children:[(0,x.jsx)(`h4`,{className:`text-caption-bold`,children:`Выбор нескольких`}),(0,x.jsx)(m,{title:`Все предметы`,checked:o,onChange:()=>a(o===`yes`?[]:r)}),r.map(e=>(0,x.jsx)(m,{title:e,description:`Подпись`,checked:i.includes(e)?`yes`:`no`,onChange:t=>a(n=>t===`yes`?[...n,e]:n.filter(t=>t!==e))},e))]})]})}},k={name:`Контролы`,render:()=>{function e({c:e,s:t}){let[n,r]=(0,b.useState)(e);return(0,x.jsx)(s,{checked:n,state:t,onChange:r,"aria-label":`Чекбокс`})}function t({c:e,s:t}){let[n,r]=(0,b.useState)(e);return(0,x.jsx)(c,{checked:n,state:t,onChange:r,onClick:()=>n===`yes`&&r(`no`),"aria-label":`Радиокнопка`})}return(0,x.jsx)(`div`,{className:`li-sec`,children:w.map(n=>(0,x.jsxs)(`div`,{className:`li-controls`,children:[(0,x.jsx)(`span`,{className:`text-caption`,style:{width:80,color:`var(--content-secondary)`},children:n}),S.map(t=>(0,x.jsx)(e,{c:t,s:n},t)),C.map(e=>(0,x.jsx)(t,{c:e,s:n},e))]},n))})}},A=[`Playground`,`AllStates`,`InProduct`,`Controls`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => <div className="li-list"><LiveCheckbox {...args} description={args.description || undefined} /></div>,
}`,...E.parameters?.docs?.source},description:{story:`Меняй свойства в панели ниже или нажми на строку`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния',
  render: () => (
    <div>
      <div className="li-sec">
        <h3 className="text-h4-bold">List item / Checkbox</h3>
        <div className="li-cols">
          {states.map((s) => (
            <div key={s} className="li-panel">
              <h4 className="text-caption-bold">State = {s}</h4>
              {checkedCb.flatMap((c) => [false, true].map((d) => (
                <LiveCheckbox key={c + d} state={s} checked={c} title={\`Checked = \${c}\`} description={d ? 'Подпись' : undefined} />
              )))}
            </div>
          ))}
        </div>
      </div>
      <div className="li-sec">
        <h3 className="text-h4-bold">List item / Radio</h3>
        <div className="li-cols">
          {states.map((s) => <RadioPanel key={s} state={s} />)}
        </div>
      </div>
      <div className="li-sec">
        <h3 className="text-h4-bold">List item / Default</h3>
        <div className="li-panel">
          <ListItem title="Без подписи" />
          <ListItem title="С подписью" description="Подпись" />
        </div>
      </div>
    </div>
  ),
}`,...D.parameters?.docs?.source},description:{story:`Все состояния: строки нажимаются (кроме недоступных)`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: () => {
    const opts = ['Каждый день', 'Раз в неделю', 'Никогда'];
    const [freq, setFreq] = useState(opts[1]);
    const subj = ['Математика', 'Русский язык', 'Окружающий мир'];
    const [picked, setPicked] = useState<string[]>(['Математика']);
    const all: CheckboxChecked = picked.length === 0 ? 'no' : picked.length === subj.length ? 'yes' : 'indeterminate';
    return (
      <div className="li-cols">
        <div className="li-panel">
          <h4 className="text-caption-bold">Выбор одного</h4>
          {opts.map((o) => <ListItemRadio key={o} name="freq" value={o} title={o} checked={freq === o ? 'yes' : 'no'} onChange={() => setFreq(o)} />)}
        </div>
        <div className="li-panel">
          <h4 className="text-caption-bold">Выбор нескольких</h4>
          <ListItemCheckbox title="Все предметы" checked={all} onChange={() => setPicked(all === 'yes' ? [] : subj)} />
          {subj.map((s) => (
            <ListItemCheckbox key={s} title={s} description="Подпись" checked={picked.includes(s) ? 'yes' : 'no'}
              onChange={(v) => setPicked((l) => (v === 'yes' ? [...l, s] : l.filter((x) => x !== s)))} />
          ))}
        </div>
      </div>
    );
  },
}`,...O.parameters?.docs?.source},description:{story:`Как в продукте: выбор одного варианта и нескольких, с «частично выбран» у родителя`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Контролы',
  render: () => {
    function LiveCb({ c, s }: { c: CheckboxChecked; s: 'default' | 'disabled' }) { const [v, setV] = useState(c); return <Checkbox checked={v} state={s} onChange={setV} aria-label="Чекбокс" />; }
    function LiveRd({ c, s }: { c: RadioChecked; s: 'default' | 'disabled' }) { const [v, setV] = useState(c); return <Radio checked={v} state={s} onChange={setV} onClick={() => v === 'yes' && setV('no')} aria-label="Радиокнопка" />; }
    return (
      <div className="li-sec">
        {states.map((s) => (
          <div key={s} className="li-controls">
            <span className="text-caption" style={{ width: 80, color: 'var(--content-secondary)' }}>{s}</span>
            {checkedCb.map((c) => <LiveCb key={c} c={c} s={s} />)}
            {checkedRd.map((c) => <LiveRd key={c} c={c} s={s} />)}
          </div>
        ))}
      </div>
    );
  },
}`,...k.parameters?.docs?.source},description:{story:"Чекбокс и радиокнопка отдельно — части строк (в Figma `.checkbox` и `.radio` скрыты из публикации). Нажимаются",...k.parameters?.docs?.description}}}})))()}j();export{D as AllStates,k as Controls,O as InProduct,E as Playground,A as __namedExportsOrder,T as default};