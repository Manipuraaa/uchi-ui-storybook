import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-B0NtX1oU.js";import{r,t as i}from"./icons-Dmr0QQ2I.js";function a({state:e=`default`,label:t,iconLeft:n,iconRight:r,badge:i,className:a,type:s=`button`,...c}){let l=e===`selected`;return(0,o.jsxs)(`button`,{type:s,"aria-pressed":l,className:[`uchi-chip`,l&&`uchi-chip--selected`,a].filter(Boolean).join(` `),...c,children:[n&&(0,o.jsx)(`span`,{className:`uchi-chip__icon`,children:n}),(0,o.jsx)(`span`,{className:`uchi-chip__label text-caption-bold`,children:t}),r&&(0,o.jsx)(`span`,{className:`uchi-chip__icon`,children:r}),i!==void 0&&(0,o.jsx)(`span`,{className:`uchi-chip__badge text-caption-small-bold`,children:i})]})}var o;function s(){return(s=e((()=>{o=t()})))()}var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c=n(),s(),r(),l=t(),u=[`default`,`selected`],d={title:`Компоненты/Chip`,id:`components-chip`,component:a,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Чип — короткий выбор или фильтр. `default` — не выбран, `selected` — выбран.\n\nТекст в одну строку; длинный обрезается многоточием, чип не шире 600 (`content_max_width`). Высота 36 во всех режимах платформы.\n\n**Иконка слева** — по желанию. **Иконка справа** — только когда чип работает как селектор: по нажатию открывается выпадающий список или боттом-шит с выбором одного варианта. **Бейдж** — число на чипе.\n\nFigma: «🟢 Chips» → набор `Chips`. Спецификация и токены — `components/chips/README.md` в репозитории."}}},argTypes:{state:{control:`inline-radio`,options:u,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:{control:!1,description:"Figma `Show Icon Left` + `Icon Left`"},iconRight:{control:!1,description:"Figma `Show Icon Right` + `Icon Right` — только у чипа-селектора"},badge:{control:`number`,description:"Figma `Show Badge`: число на бейдже"}},args:{state:`default`,label:`Чип`}},f={name:`Песочница`,render:e=>{let[t,n]=(0,c.useState)(e.state===`selected`);return(0,l.jsx)(a,{...e,state:t?`selected`:`default`,onClick:()=>n(!t)})}},p={name:`Все состояния`,render:()=>(0,l.jsxs)(`table`,{className:`ch-grid`,children:[(0,l.jsx)(`thead`,{children:(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`th`,{}),(0,l.jsx)(`th`,{children:`Только текст`}),(0,l.jsx)(`th`,{children:`Иконка слева`}),(0,l.jsx)(`th`,{children:`Селектор`}),(0,l.jsx)(`th`,{children:`Бейдж`})]})}),(0,l.jsx)(`tbody`,{children:u.map(e=>(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`th`,{children:e}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,iconLeft:(0,l.jsx)(i,{name:`ic_circle`})})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,badge:1})})]},e))})]})},m=[`Все`,`Математика`,`Русский язык`,`Окружающий мир`,`Английский`],h={name:`Фильтры`,render:()=>{let[e,t]=(0,c.useState)(`Все`);return(0,l.jsxs)(`div`,{className:`ch-row`,children:[(0,l.jsx)(a,{label:`3 «Б» класс`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})}),m.map(n=>(0,l.jsx)(a,{label:n,state:e===n?`selected`:`default`,onClick:()=>t(n)},n))]})}},g={name:`Длинный текст`,render:()=>(0,l.jsx)(a,{label:`Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки`})},_=[`Playground`,`AllStates`,`Filters`,`LongLabel`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => {
    const [on, setOn] = useState(args.state === 'selected');
    return <Chip {...args} state={on ? 'selected' : 'default'} onClick={() => setOn(!on)} />;
  },
}`,...f.parameters?.docs?.source},description:{story:`Нажми на чип — он выберется`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния',
  render: () => (
    <table className="ch-grid">
      <thead>
        <tr>
          <th />
          <th>Только текст</th>
          <th>Иконка слева</th>
          <th>Селектор</th>
          <th>Бейдж</th>
        </tr>
      </thead>
      <tbody>
        {states.map((s) => (
          <tr key={s}>
            <th>{s}</th>
            <td><Chip state={s} label="Чип" /></td>
            <td><Chip state={s} label="Чип" iconLeft={<Icon name="ic_circle" />} /></td>
            <td><Chip state={s} label="Чип" iconRight={<Icon name="ic_expand_down" />} /></td>
            <td><Chip state={s} label="Чип" badge={1} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma`,...p.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Фильтры',
  render: () => {
    const [sel, setSel] = useState('Все');
    return (
      <div className="ch-row">
        <Chip label="3 «Б» класс" iconRight={<Icon name="ic_expand_down" />} />
        {filters.map((f) => (
          <Chip key={f} label={f} state={sel === f ? 'selected' : 'default'} onClick={() => setSel(f)} />
        ))}
      </div>
    );
  },
}`,...h.parameters?.docs?.source},description:{story:`Ряд фильтров: выбран один`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст',
  render: () => (
    <Chip label="Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки" />
  ),
}`,...g.parameters?.docs?.source},description:{story:`Длинный текст обрезается, чип не шире 600`,...g.parameters?.docs?.description}}}})))()}v();export{p as AllStates,h as Filters,g as LongLabel,f as Playground,_ as __namedExportsOrder,d as default};