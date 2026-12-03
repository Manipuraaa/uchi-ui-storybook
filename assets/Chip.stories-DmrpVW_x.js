import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,q as i}from"./iframe-BVG55ctw.js";import{r as a,t as o}from"./icons-Clje4TCa.js";function s({state:e=`default`,label:t,iconLeft:n,iconRight:r,badge:i,className:a,type:o=`button`,...s}){let l=e===`selected`;return(0,c.jsxs)(`button`,{type:o,"aria-pressed":l,className:[`uchi-chip`,l&&`uchi-chip--selected`,a].filter(Boolean).join(` `),...s,children:[n&&(0,c.jsx)(`span`,{className:`uchi-chip__icon`,children:n}),(0,c.jsx)(`span`,{className:`uchi-chip__label text-caption-bold`,children:t}),r&&(0,c.jsx)(`span`,{className:`uchi-chip__icon`,children:r}),i!==void 0&&(0,c.jsx)(`span`,{className:`uchi-chip__badge text-caption-small-bold`,children:i})]})}var c;function l(){return(l=e((()=>{c=t()})))()}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),u=n(),l(),a(),d=t(),i(),{useArgs:f}=__STORYBOOK_MODULE_PREVIEW_API__,p=[`default`,`selected`],m=[`нет`,`ic_circle`,`ic_chart`,`ic_dino_grisha`,`ic_expand_down`,`ic_filter_fill`,`ic_calendar`],h=Object.fromEntries(m.map(e=>[e,e===`нет`?void 0:(0,d.jsx)(o,{name:e})])),g={title:`Компоненты/Chip`,id:`components-chip`,component:s,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Чип — короткий выбор или фильтр. `default` — не выбран, `selected` — выбран.\n\nТекст в одну строку; длинный обрезается многоточием, чип не шире 600 (`content_max_width`). Высота 36 во всех режимах платформы.\n\n**Иконка слева** — по желанию. **Иконка справа** — только когда чип работает как селектор: по нажатию открывается выпадающий список или боттом-шит с выбором одного варианта. **Бейдж** — число на чипе.\n\nFigma: «🟢 Chips» → набор `Chips`. Спецификация и токены — `components/chips/README.md` в репозитории."}}},argTypes:{state:{control:`inline-radio`,options:p,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:{control:`select`,options:m,mapping:h,description:"Figma `Show Icon Left` + `Icon Left`"},iconRight:{control:`select`,options:m,mapping:h,description:"Figma `Show Icon Right` + `Icon Right` — только у чипа-селектора (обычно `ic_expand_down`)"},badge:{control:`number`,description:"Figma `Show Badge`: число на бейдже"}},args:{state:`default`,label:`Чип`}},_={name:`Песочница`,render:function(e){let[,t]=f();return(0,d.jsx)(s,{...e,onClick:()=>t({state:e.state===`selected`?`default`:`selected`})})}},v={name:`Все состояния`,render:()=>(0,d.jsxs)(`table`,{className:`ch-grid`,children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{}),(0,d.jsx)(`th`,{children:`Только текст`}),(0,d.jsx)(`th`,{children:`Иконка слева`}),(0,d.jsx)(`th`,{children:`Селектор`}),(0,d.jsx)(`th`,{children:`Бейдж`})]})}),(0,d.jsx)(`tbody`,{children:p.map(e=>(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:e}),(0,d.jsx)(`td`,{children:(0,d.jsx)(s,{state:e,label:`Чип`})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(s,{state:e,label:`Чип`,iconLeft:(0,d.jsx)(o,{name:`ic_circle`})})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(s,{state:e,label:`Чип`,iconRight:(0,d.jsx)(o,{name:`ic_expand_down`})})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(s,{state:e,label:`Чип`,badge:1})})]},e))})]})},y={name:`Как в продукте`,render:()=>{let[e,t]=(0,u.useState)(`Год`),[n,r]=(0,u.useState)([`Язык и чтение`,`Навыки XXI века`]),i=e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,d.jsxs)(`div`,{className:`ch-cases`,children:[(0,d.jsxs)(`section`,{children:[(0,d.jsx)(`h3`,{className:`text-body-bold`,children:`Единичный выбор`}),(0,d.jsx)(`div`,{className:`ch-row`,children:[`Месяц`,`Полгода`,`Год`].map(n=>(0,d.jsx)(s,{label:n,state:e===n?`selected`:`default`,badge:n===`Год`?1:void 0,onClick:()=>t(n)},n))})]}),(0,d.jsxs)(`section`,{children:[(0,d.jsx)(`h3`,{className:`text-body-bold`,children:`Мультивыбор`}),(0,d.jsx)(`div`,{className:`ch-row`,children:[`Математика и логика`,`Язык и чтение`,`Мир вокруг`,`Навыки XXI века`].map(e=>(0,d.jsx)(s,{label:e,state:n.includes(e)?`selected`:`default`,onClick:()=>i(e)},e))})]}),(0,d.jsxs)(`section`,{children:[(0,d.jsx)(`h3`,{className:`text-body-bold`,children:`Выбор даты`}),(0,d.jsxs)(`div`,{className:`ch-row`,children:[(0,d.jsx)(s,{state:`selected`,label:`с 14.09.2022`,iconRight:(0,d.jsx)(o,{name:`ic_expand_down`})}),(0,d.jsx)(s,{state:`selected`,label:`по 14.10.2022`,iconRight:(0,d.jsx)(o,{name:`ic_expand_down`})})]})]}),(0,d.jsxs)(`section`,{children:[(0,d.jsx)(`h3`,{className:`text-body-bold`,children:`Более сложная фильтрация`}),(0,d.jsxs)(`div`,{className:`ch-row`,children:[(0,d.jsx)(s,{state:`selected`,label:`МАОУ СОШ № 5 Тюмени`,iconRight:(0,d.jsx)(o,{name:`ic_expand_down`})}),(0,d.jsx)(s,{state:`selected`,label:`2 «Б»`,iconRight:(0,d.jsx)(o,{name:`ic_expand_down`})}),(0,d.jsx)(s,{label:`Кабинет`}),(0,d.jsx)(s,{label:`Парта`})]})]}),(0,d.jsxs)(`section`,{children:[(0,d.jsx)(`h3`,{className:`text-body-bold`,children:`С иконками`}),(0,d.jsxs)(`div`,{className:`ch-row`,children:[(0,d.jsx)(s,{label:`Статистика`,iconLeft:(0,d.jsx)(o,{name:`ic_chart`})}),(0,d.jsx)(s,{label:`Ученики`,iconLeft:(0,d.jsx)(o,{name:`ic_dino_grisha`})})]})]})]})}},b={name:`Длинный текст`,render:()=>(0,d.jsx)(s,{label:`Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки`})},x=[`Playground`,`AllStates`,`InProduct`,`LongLabel`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <Chip
        {...args}
        onClick={() => updateArgs({ state: args.state === 'selected' ? 'default' : 'selected' })}
      />
    );
  },
}`,..._.parameters?.docs?.source},description:{story:`Меняй свойства в панели ниже или нажми на чип — он выберется`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:`Сценарии из продукта — как во фрейме «Чипы» на странице «🟢 Chips» в Figma. Чипы можно нажимать`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст',
  render: () => (
    <Chip label="Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки" />
  ),
}`,...b.parameters?.docs?.source},description:{story:`Длинный текст обрезается, чип не шире 600`,...b.parameters?.docs?.description}}}})))()}S();export{v as AllStates,y as InProduct,b as LongLabel,_ as Playground,x as __namedExportsOrder,g as default};