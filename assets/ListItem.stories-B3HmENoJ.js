import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-DYQltNk3.js";import{n as r,t as i}from"./useSynced-OqUb6J-J.js";import{a,i as o,n as s,o as c,r as l,s as u,t as d}from"./ListItem-CD-eqZRW.js";function f({checked:e=`no`,...t}){let[n,i]=r(e);return(0,h.jsx)(s,{...t,checked:n,onChange:i})}function p({state:e}){let[t,n]=(0,m.useState)(`yes`);return(0,h.jsxs)(`div`,{className:`li-panel`,children:[(0,h.jsxs)(`h4`,{className:`text-caption-bold`,children:[`State = `,e]}),_.flatMap(r=>[!1,!0].map(i=>{let a=r+(i?`-d`:``);return(0,h.jsx)(l,{name:`rp-${e}`,value:a,state:e,checked:t===a||t===`yes`&&r===`yes`&&!i?`yes`:`no`,onChange:()=>n(a),title:`Checked = ${r}`,description:i?`Подпись`:void 0},a)}))]})}var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{m=n(),o(),u(),i(),h=t(),g=[`no`,`yes`,`indeterminate`],_=[`no`,`yes`],v=[`default`,`disabled`],y={title:`Компоненты/List item`,id:`components-list-item`,component:s,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Строка списка. Три компонента, как в Figma: `ListItem` (List item / Default) — просто текст, `ListItemCheckbox` — с чекбоксом, выбор нескольких, `ListItemRadio` — с радиокнопкой, выбор одного из группы. Нажимается вся строка.\n\n**Checked** `no` / `yes`, у чекбокса ещё `indeterminate` — частично выбран (у родительского пункта, когда выбрана часть вложенных). **State** `default` / `disabled` — независимо от выбранности.\n\n**Title** — основной текст, **Description** — подпись под ним (не задана — не показывается). Размер текста зависит от платформы: мобилка 15/18 и 13/14, веб 18/24 и 14/20 — переключи «Платформа» в панели сверху.\n\nСтрока идёт от края до края экрана, поля внутри; не шире 640 (`content_max_width_full`).\n\nFigma: «🟢 List item (default, checkbox, radio)». Спецификация — `components/controls/README.md`."}}},argTypes:{title:{control:`text`,description:"Figma `Title`"},description:{control:`text`,description:"Figma `Description` + `Show Description`"},checked:{control:`inline-radio`,options:g,description:"Figma `Checked`"},state:{control:`inline-radio`,options:v,description:"Figma `State`"}},args:{title:`Основной текст`,description:``,checked:`no`,state:`default`}},b={name:`Песочница`,render:e=>(0,h.jsx)(`div`,{className:`li-list`,children:(0,h.jsx)(f,{...e,description:e.description||void 0})})},x={name:`Все состояния`,render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`div`,{className:`li-sec`,children:[(0,h.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Checkbox`}),(0,h.jsx)(`div`,{className:`li-cols`,children:v.map(e=>(0,h.jsxs)(`div`,{className:`li-panel`,children:[(0,h.jsxs)(`h4`,{className:`text-caption-bold`,children:[`State = `,e]}),g.flatMap(t=>[!1,!0].map(n=>(0,h.jsx)(f,{state:e,checked:t,title:`Checked = ${t}`,description:n?`Подпись`:void 0},t+n)))]},e))})]}),(0,h.jsxs)(`div`,{className:`li-sec`,children:[(0,h.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Radio`}),(0,h.jsx)(`div`,{className:`li-cols`,children:v.map(e=>(0,h.jsx)(p,{state:e},e))})]}),(0,h.jsxs)(`div`,{className:`li-sec`,children:[(0,h.jsx)(`h3`,{className:`text-h4-bold`,children:`List item / Default`}),(0,h.jsxs)(`div`,{className:`li-panel`,children:[(0,h.jsx)(d,{title:`Без подписи`}),(0,h.jsx)(d,{title:`С подписью`,description:`Подпись`})]})]})]})},S={name:`Как в продукте`,render:()=>{let e=[`Каждый день`,`Раз в неделю`,`Никогда`],[t,n]=(0,m.useState)(e[1]),r=[`Математика`,`Русский язык`,`Окружающий мир`],[i,a]=(0,m.useState)([`Математика`]),o=i.length===0?`no`:i.length===r.length?`yes`:`indeterminate`;return(0,h.jsxs)(`div`,{className:`li-cols`,children:[(0,h.jsxs)(`div`,{className:`li-panel`,children:[(0,h.jsx)(`h4`,{className:`text-caption-bold`,children:`Выбор одного`}),e.map(e=>(0,h.jsx)(l,{name:`freq`,value:e,title:e,checked:t===e?`yes`:`no`,onChange:()=>n(e)},e))]}),(0,h.jsxs)(`div`,{className:`li-panel`,children:[(0,h.jsx)(`h4`,{className:`text-caption-bold`,children:`Выбор нескольких`}),(0,h.jsx)(s,{title:`Все предметы`,checked:o,onChange:()=>a(o===`yes`?[]:r)}),r.map(e=>(0,h.jsx)(s,{title:e,description:`Подпись`,checked:i.includes(e)?`yes`:`no`,onChange:t=>a(n=>t===`yes`?[...n,e]:n.filter(t=>t!==e))},e))]})]})}},C={name:`Контролы`,render:()=>{function e({c:e,s:t}){let[n,r]=(0,m.useState)(e);return(0,h.jsx)(a,{checked:n,state:t,onChange:r,"aria-label":`Чекбокс`})}function t({c:e,s:t}){let[n,r]=(0,m.useState)(e);return(0,h.jsx)(c,{checked:n,state:t,onChange:r,onClick:()=>n===`yes`&&r(`no`),"aria-label":`Радиокнопка`})}return(0,h.jsx)(`div`,{className:`li-sec`,children:v.map(n=>(0,h.jsxs)(`div`,{className:`li-controls`,children:[(0,h.jsx)(`span`,{className:`text-caption`,style:{width:80,color:`var(--content-secondary)`},children:n}),g.map(t=>(0,h.jsx)(e,{c:t,s:n},t)),_.map(e=>(0,h.jsx)(t,{c:e,s:n},e))]},n))})}},w=[`Playground`,`AllStates`,`InProduct`,`Controls`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => <div className="li-list"><LiveCheckbox {...args} description={args.description || undefined} /></div>,
}`,...b.parameters?.docs?.source},description:{story:`Меняй свойства в панели ниже или нажми на строку`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Все состояния: строки нажимаются (кроме недоступных)`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Как в продукте: выбор одного варианта и нескольких, с «частично выбран» у родителя`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"Чекбокс и радиокнопка отдельно — части строк (в Figma `.checkbox` и `.radio` скрыты из публикации). Нажимаются",...C.parameters?.docs?.description}}}})))()}T();export{x as AllStates,C as Controls,S as InProduct,b as Playground,w as __namedExportsOrder,y as default};