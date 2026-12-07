import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n}from"./iframe-B9d5VIPp.js";import{n as r,t as i}from"./Chip-uDGbfuHK.js";import{r as a,t as o}from"./icons-B8Bjw1XU.js";import{n as s,t as c}from"./useSynced-DovhZlra.js";import{n as l,t as u}from"./iconControl-bhoXmETL.js";function d({state:e=`default`,...t}){let[n,r]=s(e);return(0,p.jsx)(i,{...t,state:n,onClick:()=>r(n===`selected`?`default`:`selected`)})}var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=n(),l(),r(),c(),a(),p=t(),m=[`default`,`selected`],h={title:`Компоненты/Chip`,id:`components-chip`,component:i,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Чип — короткий выбор или фильтр. `default` — не выбран, `selected` — выбран.\n\nТекст в одну строку; длинный обрезается многоточием, чип не шире 600 (`content_max_width`). Высота 36 во всех режимах платформы.\n\n**Иконка слева** — по желанию. **Иконка справа** — только когда чип работает как селектор: по нажатию открывается выпадающий список или боттом-шит с выбором одного варианта. **Бейдж** — число на чипе.\n\nFigma: «🟢 Chips» → набор `Chips`. Спецификация и токены — `components/chips/README.md` в репозитории."}}},argTypes:{state:{control:`inline-radio`,options:m,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:u("Figma `Show Icon Left` + `Icon Left`"),iconRight:u("Figma `Show Icon Right` + `Icon Right` — только у чипа-селектора (обычно `ic_expand_down`)"),badge:{control:`number`,description:"Figma `Show Badge`: число на бейдже"}},args:{state:`default`,label:`Чип`}},g={name:`Песочница`,render:e=>(0,p.jsx)(d,{...e})},_={name:`Все состояния`,render:()=>(0,p.jsxs)(`table`,{className:`ch-grid`,children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{}),(0,p.jsx)(`th`,{children:`Только текст`}),(0,p.jsx)(`th`,{children:`Иконка слева`}),(0,p.jsx)(`th`,{children:`Селектор`}),(0,p.jsx)(`th`,{children:`Бейдж`})]})}),(0,p.jsx)(`tbody`,{children:m.map(e=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{children:e}),(0,p.jsx)(`td`,{children:(0,p.jsx)(d,{state:e,label:`Чип`})}),(0,p.jsx)(`td`,{children:(0,p.jsx)(d,{state:e,label:`Чип`,iconLeft:(0,p.jsx)(o,{name:`ic_circle`})})}),(0,p.jsx)(`td`,{children:(0,p.jsx)(d,{state:e,label:`Чип`,iconRight:(0,p.jsx)(o,{name:`ic_expand_down`})})}),(0,p.jsx)(`td`,{children:(0,p.jsx)(d,{state:e,label:`Чип`,badge:1})})]},e))})]})},v={name:`Как в продукте`,render:()=>{let[e,t]=(0,f.useState)(`Год`),[n,r]=(0,f.useState)([`Язык и чтение`,`Навыки XXI века`]),a=e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,p.jsxs)(`div`,{className:`ch-cases`,children:[(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h3`,{className:`text-body-bold`,children:`Единичный выбор`}),(0,p.jsx)(`div`,{className:`ch-row`,children:[`Месяц`,`Полгода`,`Год`].map(n=>(0,p.jsx)(i,{label:n,state:e===n?`selected`:`default`,badge:n===`Год`?1:void 0,onClick:()=>t(n)},n))})]}),(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h3`,{className:`text-body-bold`,children:`Мультивыбор`}),(0,p.jsx)(`div`,{className:`ch-row`,children:[`Математика и логика`,`Язык и чтение`,`Мир вокруг`,`Навыки XXI века`].map(e=>(0,p.jsx)(i,{label:e,state:n.includes(e)?`selected`:`default`,onClick:()=>a(e)},e))})]}),(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h3`,{className:`text-body-bold`,children:`Выбор даты`}),(0,p.jsxs)(`div`,{className:`ch-row`,children:[(0,p.jsx)(d,{state:`selected`,label:`с 14.09.2022`,iconRight:(0,p.jsx)(o,{name:`ic_expand_down`})}),(0,p.jsx)(d,{state:`selected`,label:`по 14.10.2022`,iconRight:(0,p.jsx)(o,{name:`ic_expand_down`})})]})]}),(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h3`,{className:`text-body-bold`,children:`Более сложная фильтрация`}),(0,p.jsxs)(`div`,{className:`ch-row`,children:[(0,p.jsx)(d,{state:`selected`,label:`МАОУ СОШ № 5 Тюмени`,iconRight:(0,p.jsx)(o,{name:`ic_expand_down`})}),(0,p.jsx)(d,{state:`selected`,label:`2 «Б»`,iconRight:(0,p.jsx)(o,{name:`ic_expand_down`})}),(0,p.jsx)(d,{label:`Кабинет`}),(0,p.jsx)(d,{label:`Парта`})]})]}),(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h3`,{className:`text-body-bold`,children:`С иконками`}),(0,p.jsxs)(`div`,{className:`ch-row`,children:[(0,p.jsx)(d,{label:`Статистика`,iconLeft:(0,p.jsx)(o,{name:`ic_chart`})}),(0,p.jsx)(d,{label:`Ученики`,iconLeft:(0,p.jsx)(o,{name:`ic_dino_grisha`})})]})]})]})}},y={name:`Длинный текст`,render:()=>(0,p.jsx)(d,{label:`Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки`})},b=[`Playground`,`AllStates`,`InProduct`,`LongLabel`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => <LiveChip {...args} />,
}`,...g.parameters?.docs?.source},description:{story:`Меняй свойства в панели ниже или нажми на чип — он выберется`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
            <td><LiveChip state={s} label="Чип" /></td>
            <td><LiveChip state={s} label="Чип" iconLeft={<Icon name="ic_circle" />} /></td>
            <td><LiveChip state={s} label="Чип" iconRight={<Icon name="ic_expand_down" />} /></td>
            <td><LiveChip state={s} label="Чип" badge={1} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma. Чипы нажимаются`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
            <LiveChip state="selected" label="с 14.09.2022" iconRight={<Icon name="ic_expand_down" />} />
            <LiveChip state="selected" label="по 14.10.2022" iconRight={<Icon name="ic_expand_down" />} />
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">Более сложная фильтрация</h3>
          <div className="ch-row">
            <LiveChip state="selected" label="МАОУ СОШ № 5 Тюмени" iconRight={<Icon name="ic_expand_down" />} />
            <LiveChip state="selected" label="2 «Б»" iconRight={<Icon name="ic_expand_down" />} />
            <LiveChip label="Кабинет" />
            <LiveChip label="Парта" />
          </div>
        </section>
        <section>
          <h3 className="text-body-bold">С иконками</h3>
          <div className="ch-row">
            <LiveChip label="Статистика" iconLeft={<Icon name="ic_chart" />} />
            <LiveChip label="Ученики" iconLeft={<Icon name="ic_dino_grisha" />} />
          </div>
        </section>
      </div>
    );
  },
}`,...v.parameters?.docs?.source},description:{story:`Сценарии из продукта — как во фрейме «Чипы» на странице «🟢 Chips» в Figma. Чипы можно нажимать`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст',
  render: () => (
    <LiveChip label="Очень длинный текст чипа, который упирается в максимальную ширину и обрезается многоточием в конце строки" />
  ),
}`,...y.parameters?.docs?.source},description:{story:`Длинный текст обрезается, чип не шире 600`,...y.parameters?.docs?.description}}}})))()}x();export{_ as AllStates,v as InProduct,y as LongLabel,g as Playground,b as __namedExportsOrder,h as default};