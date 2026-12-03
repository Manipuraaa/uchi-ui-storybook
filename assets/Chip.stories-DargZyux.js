import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-DnBf6MO_.js";import{r,t as i}from"./icons-D65E-CMH.js";function a({state:e=`default`,label:t,iconLeft:n,iconRight:r,badge:i,className:a,type:s=`button`,...c}){let l=e===`selected`;return(0,o.jsxs)(`button`,{type:s,"aria-pressed":l,className:[`uchi-chip`,l&&`uchi-chip--selected`,a].filter(Boolean).join(` `),...c,children:[n&&(0,o.jsx)(`span`,{className:`uchi-chip__icon`,children:n}),(0,o.jsx)(`span`,{className:`uchi-chip__label text-caption-bold`,children:t}),r&&(0,o.jsx)(`span`,{className:`uchi-chip__icon`,children:r}),i!==void 0&&(0,o.jsx)(`span`,{className:`uchi-chip__badge text-caption-small-bold`,children:i})]})}var o;function s(){return(s=e((()=>{o=t()})))()}var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{c=n(),s(),r(),l=t(),u=[`default`,`selected`],d={title:`Компоненты/Chip`,id:`components-chip`,component:a,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Чип — короткий выбор или фильтр. `default` — не выбран, `selected` — выбран.\n\nТекст в одну строку; длинный обрезается многоточием, чип не шире 600 (`content_max_width`). Высота 36 во всех режимах платформы.\n\n**Иконка слева** — по желанию. **Иконка справа** — только когда чип работает как селектор: по нажатию открывается выпадающий список или боттом-шит с выбором одного варианта. **Бейдж** — число на чипе.\n\nFigma: «🟢 Chips» → набор `Chips`. Спецификация и токены — `components/chips/README.md` в репозитории."}}},argTypes:{state:{control:`inline-radio`,options:u,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:{control:!1,description:"Figma `Show Icon Left` + `Icon Left`"},iconRight:{control:!1,description:"Figma `Show Icon Right` + `Icon Right` — только у чипа-селектора"},badge:{control:`number`,description:"Figma `Show Badge`: число на бейдже"}},args:{state:`default`,label:`Чип`}},f={name:`Песочница`,render:e=>{let[t,n]=(0,c.useState)(e.state===`selected`);return(0,l.jsx)(a,{...e,state:t?`selected`:`default`,onClick:()=>n(!t)})}},p={name:`Все состояния`,render:()=>(0,l.jsxs)(`table`,{className:`ch-grid`,children:[(0,l.jsx)(`thead`,{children:(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`th`,{}),(0,l.jsx)(`th`,{children:`Только текст`}),(0,l.jsx)(`th`,{children:`Иконка слева`}),(0,l.jsx)(`th`,{children:`Селектор`}),(0,l.jsx)(`th`,{children:`Бейдж`})]})}),(0,l.jsx)(`tbody`,{children:u.map(e=>(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`th`,{children:e}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,iconLeft:(0,l.jsx)(i,{name:`ic_circle`})})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})})}),(0,l.jsx)(`td`,{children:(0,l.jsx)(a,{state:e,label:`Чип`,badge:1})})]},e))})]})},m={name:`Как в продукте`,render:()=>{let[e,t]=(0,c.useState)(`Год`),[n,r]=(0,c.useState)([`Язык и чтение`,`Навыки XXI века`]),o=e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,l.jsxs)(`div`,{className:`ch-cases`,children:[(0,l.jsxs)(`section`,{children:[(0,l.jsx)(`h3`,{className:`text-body-bold`,children:`Единичный выбор`}),(0,l.jsx)(`div`,{className:`ch-row`,children:[`Месяц`,`Полгода`,`Год`].map(n=>(0,l.jsx)(a,{label:n,state:e===n?`selected`:`default`,badge:n===`Год`?1:void 0,onClick:()=>t(n)},n))})]}),(0,l.jsxs)(`section`,{children:[(0,l.jsx)(`h3`,{className:`text-body-bold`,children:`Мультивыбор`}),(0,l.jsx)(`div`,{className:`ch-row`,children:[`Математика и логика`,`Язык и чтение`,`Мир вокруг`,`Навыки XXI века`].map(e=>(0,l.jsx)(a,{label:e,state:n.includes(e)?`selected`:`default`,onClick:()=>o(e)},e))})]}),(0,l.jsxs)(`section`,{children:[(0,l.jsx)(`h3`,{className:`text-body-bold`,children:`Выбор даты`}),(0,l.jsxs)(`div`,{className:`ch-row`,children:[(0,l.jsx)(a,{state:`selected`,label:`с 14.09.2022`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})}),(0,l.jsx)(a,{state:`selected`,label:`по 14.10.2022`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})})]})]}),(0,l.jsxs)(`section`,{children:[(0,l.jsx)(`h3`,{className:`text-body-bold`,children:`Более сложная фильтрация`}),(0,l.jsxs)(`div`,{className:`ch-row`,children:[(0,l.jsx)(a,{state:`selected`,label:`МАОУ СОШ № 5 Тюмени`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})}),(0,l.jsx)(a,{state:`selected`,label:`2 «Б»`,iconRight:(0,l.jsx)(i,{name:`ic_expand_down`})}),(0,l.jsx)(a,{label:`Кабинет`}),(0,l.jsx)(a,{label:`Парта`})]})]}),(0,l.jsxs)(`section`,{children:[(0,l.jsx)(`h3`,{className:`text-body-bold`,children:`С иконками`}),(0,l.jsxs)(`div`,{className:`ch-row`,children:[(0,l.jsx)(a,{label:`Статистика`,iconLeft:(0,l.jsx)(i,{name:`ic_chart`})}),(0,l.jsx)(a,{label:`Ученики`,iconLeft:(0,l.jsx)(i,{name:`ic_dino_grisha`})})]})]})]})}},h={name:`Длинный текст`,render:()=>(0,l.jsx)(a,{label:`Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки`})},g=[`Playground`,`AllStates`,`InProduct`,`LongLabel`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: () => {
    const [period, setPeriod] = useState('Год');
    const [subjects, setSubjects] = useState<string[]>(['Язык и чтение', 'Навыки XXI века']);
    const toggle = (x: string) => setSubjects((l) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]));
    return (
      <div className="ch-cases">
        <section>
          <h3 className="text-body-bold">Единичный выбор</h3>
          <div className="ch-row">
            {['Месяц', 'Полгода', 'Год'].map((p) => (
              <Chip
                key={p}
                label={p}
                state={period === p ? 'selected' : 'default'}
                badge={p === 'Год' ? 1 : undefined}
                onClick={() => setPeriod(p)}
              />
            ))}
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">Мультивыбор</h3>
          <div className="ch-row">
            {['Математика и логика', 'Язык и чтение', 'Мир вокруг', 'Навыки XXI века'].map((x) => (
              <Chip key={x} label={x} state={subjects.includes(x) ? 'selected' : 'default'} onClick={() => toggle(x)} />
            ))}
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">Выбор даты</h3>
          <div className="ch-row">
            <Chip state="selected" label="с 14.09.2022" iconRight={<Icon name="ic_expand_down" />} />
            <Chip state="selected" label="по 14.10.2022" iconRight={<Icon name="ic_expand_down" />} />
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">Более сложная фильтрация</h3>
          <div className="ch-row">
            <Chip state="selected" label="МАОУ СОШ № 5 Тюмени" iconRight={<Icon name="ic_expand_down" />} />
            <Chip state="selected" label="2 «Б»" iconRight={<Icon name="ic_expand_down" />} />
            <Chip label="Кабинет" />
            <Chip label="Парта" />
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">С иконками</h3>
          <div className="ch-row">
            <Chip label="Статистика" iconLeft={<Icon name="ic_chart" />} />
            <Chip label="Ученики" iconLeft={<Icon name="ic_dino_grisha" />} />
          </div>
        </section>
      </div>
    );
  },
}`,...m.parameters?.docs?.source},description:{story:`Сценарии из продукта — как во фрейме «Чипы» на странице «🟢 Chips» в Figma. Чипы можно нажимать`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст',
  render: () => (
    <Chip label="Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки" />
  ),
}`,...h.parameters?.docs?.source},description:{story:`Длинный текст обрезается, чип не шире 600`,...h.parameters?.docs?.description}}}})))()}_();export{p as AllStates,m as InProduct,h as LongLabel,f as Playground,g as __namedExportsOrder,d as default};