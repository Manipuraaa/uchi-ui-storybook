import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-Bp4mntWg.js";import{n,r,t as i}from"./icons-EBWKtbus.js";import{n as a,t as o}from"./iconControl-1Hso8dQ5.js";import"./Button.stories-_qpl2PEm.js";function s({size:e=`l`,variant:t=`brand`,state:r=`default`,label:i,iconLeft:a,iconRight:o,icon:s,className:l,onClick:u,type:d=`button`,...f}){let p=s!==void 0,m=r===`loading`,h=r===`disabled`,g=[`uchi-button`,`uchi-button--${e}`,`uchi-button--${t.replace(`_`,`-`)}`,p&&`uchi-button--icon-only`,m&&`uchi-button--loading`,l].filter(Boolean).join(` `);return(0,c.jsx)(`button`,{...f,type:d,className:g,disabled:h,"aria-disabled":m||void 0,"aria-busy":m||void 0,onClick:m?void 0:u,children:(0,c.jsxs)(`span`,{className:`uchi-button__surface`,children:[(0,c.jsx)(`span`,{className:`uchi-button__content`,children:p?(0,c.jsx)(`span`,{className:`uchi-button__icon`,children:s}):(0,c.jsxs)(c.Fragment,{children:[a&&(0,c.jsx)(`span`,{className:`uchi-button__icon`,children:a}),(0,c.jsx)(`span`,{className:`uchi-button__label`,children:i}),o&&(0,c.jsx)(`span`,{className:`uchi-button__icon`,children:o})]})}),m&&(0,c.jsx)(n,{className:`uchi-button__spinner`})]})})}var c;function l(){return(l=e((()=>{r(),c=t()})))()}var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{a(),l(),r(),u=t(),d=[`l`,`m`,`s`],f=[`brand`,`primary`,`secondary`,`tertiary`,`on_color`],p=[`default`,`loading`,`disabled`],m={title:`Компоненты/Button`,id:`components-button`,component:s,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Кнопка. Один компонент для мобильного приложения и веба: высота и радиус маленькой кнопки меняются режимом платформы.\n\n**Size.** `l` — только поверх контента или в области, где кнопки прикреплены к низу экрана (мобильное приложение). `m`, `s` — в карточках, плашках и других блоках. У `s` область нажатия на 4 px шире кнопки с каждой стороны.\n\n**Variant.** `primary` — основное действие на экране. `brand` — кнопка в цвете продукта; обычно когда на экране уже есть `primary` и нужна ещё одна заметная кнопка. `secondary` — второстепенное действие рядом с `primary`. `tertiary` — без подложки. `on_color` — белая кнопка для цветной, фото или тёмной подложки; на светлый фон в светлой теме не кладём.\n\n**State.** `loading` — действие выполняется: спиннер вместо содержимого, ширина не меняется, нажать нельзя. `disabled` — недоступно; в мобильном приложении только когда кнопку нельзя скрыть.\n\nFigma: «🟢 Buttons» → набор `Button`. Спецификация и токены — `components/button/README.md` в репозитории."}}},argTypes:{size:{control:`inline-radio`,options:d,description:"Figma `Size`"},variant:{control:`inline-radio`,options:f,description:"Figma `Variant`"},state:{control:`inline-radio`,options:p,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:o("Figma `Show Icon Left` + `Icon Left`"),iconRight:o("Figma `Show Icon Right` + `Icon Right`"),icon:o("Figma `Icon Only = yes` + `Icon`. Если выбрана — кнопка только с иконкой, текст и иконки слева / справа не показываются. Нужен `aria-label`")},args:{size:`l`,variant:`brand`,state:`default`,label:`Кнопка`}},h={name:`Песочница`,render:e=>(0,u.jsx)(`div`,{className:e.variant===`on_color`?`bs-on-color-bg`:void 0,children:(0,u.jsx)(s,{...e})})},g={name:`С иконками`,parameters:{controls:{disable:!0}},render:()=>(0,u.jsx)(`div`,{className:`bs-col`,children:d.map(e=>(0,u.jsxs)(`div`,{className:`bs-row`,children:[(0,u.jsx)(s,{size:e,label:`Кнопка`,iconLeft:(0,u.jsx)(i,{name:`ic_plus`})}),(0,u.jsx)(s,{size:e,label:`Кнопка`,iconRight:(0,u.jsx)(i,{name:`ic_arrow_right`})}),(0,u.jsx)(s,{size:e,label:`Кнопка`,iconLeft:(0,u.jsx)(i,{name:`ic_plus`}),iconRight:(0,u.jsx)(i,{name:`ic_arrow_right`})}),(0,u.jsx)(s,{size:e,icon:(0,u.jsx)(i,{name:`ic_edit`}),"aria-label":`Изменить`})]},e))})},_={name:`Все варианты`,parameters:{controls:{disable:!0}},render:()=>(0,u.jsxs)(`table`,{className:`bs-grid`,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{}),d.map(e=>(0,u.jsx)(`th`,{colSpan:2,className:`text-caption-regular`,children:e},e))]})}),(0,u.jsx)(`tbody`,{children:f.map(e=>p.map(t=>(0,u.jsxs)(`tr`,{className:e===`on_color`?`bs-on-color-row`:void 0,children:[(0,u.jsxs)(`th`,{className:`text-caption-regular`,children:[e,(0,u.jsx)(`br`,{}),t]}),d.map(n=>[(0,u.jsx)(`td`,{children:(0,u.jsx)(s,{size:n,variant:e,state:t,label:`Кнопка`})},n+`l`),(0,u.jsx)(`td`,{children:(0,u.jsx)(s,{size:n,variant:e,state:t,icon:(0,u.jsx)(i,{name:`ic_circle`}),"aria-label":`Иконка`})},n+`i`)])]},e+t)))})]})},v={name:`on_color на подложке`,parameters:{controls:{disable:!0}},render:()=>(0,u.jsxs)(`div`,{className:`bs-col`,children:[(0,u.jsx)(`div`,{className:`bs-row bs-on-color-bg`,children:p.map(e=>(0,u.jsx)(s,{variant:`on_color`,state:e,label:`Кнопка`},e))}),(0,u.jsx)(`div`,{className:`bs-row bs-on-color-bg bs-on-color-bg--dark`,children:p.map(e=>(0,u.jsx)(s,{variant:`on_color`,size:`m`,state:e,label:`Кнопка`},e))})]})},y={name:`Длинный текст`,parameters:{controls:{disable:!0}},render:()=>(0,u.jsxs)(`div`,{className:`bs-col`,children:[(0,u.jsx)(s,{label:`Очень длинный текст кнопки, который не помещается в максимальную ширину шестьсот пикселей и обрезается многоточием`}),(0,u.jsx)(`div`,{style:{width:320},children:(0,u.jsx)(s,{size:`m`,variant:`primary`,label:`Кнопка в узком контейнере — тоже многоточие`,style:{maxWidth:`100%`}})})]})},b=[`Playground`,`WithIcons`,`AllVariants`,`OnColor`,`LongLabel`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => (
    <div className={args.variant === 'on_color' ? 'bs-on-color-bg' : undefined}>
      <Button {...args} />
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Все свойства в панели снизу`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'С иконками',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="bs-col">
      {sizes.map((size) => (
        <div className="bs-row" key={size}>
          <Button size={size} label="Кнопка" iconLeft={<Icon name="ic_plus" />} />
          <Button size={size} label="Кнопка" iconRight={<Icon name="ic_arrow_right" />} />
          <Button size={size} label="Кнопка" iconLeft={<Icon name="ic_plus" />} iconRight={<Icon name="ic_arrow_right" />} />
          <Button size={size} icon={<Icon name="ic_edit" />} aria-label="Изменить" />
        </div>
      ))}
    </div>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="bs-grid">
      <thead>
        <tr>
          <th />
          {sizes.map((s) => (
            <th key={s} colSpan={2} className="text-caption-regular">
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {variants.map((variant) =>
          states.map((state) => (
            <tr key={variant + state} className={variant === 'on_color' ? 'bs-on-color-row' : undefined}>
              <th className="text-caption-regular">
                {variant}
                <br />
                {state}
              </th>
              {sizes.map((size) => [
                <td key={size + 'l'}>
                  <Button size={size} variant={variant} state={state} label="Кнопка" />
                </td>,
                <td key={size + 'i'}>
                  <Button size={size} variant={variant} state={state} icon={<Icon name="ic_circle" />} aria-label="Иконка" />
                </td>,
              ])}
            </tr>
          )),
        )}
      </tbody>
    </table>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Как сетка набора в Figma: строки — вариант × состояние, столбцы — размер × «только иконка»`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'on_color на подложке',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="bs-col">
      <div className="bs-row bs-on-color-bg">
        {states.map((state) => (
          <Button key={state} variant="on_color" state={state} label="Кнопка" />
        ))}
      </div>
      <div className="bs-row bs-on-color-bg bs-on-color-bg--dark">
        {states.map((state) => (
          <Button key={state} variant="on_color" size="m" state={state} label="Кнопка" />
        ))}
      </div>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="bs-col">
      <Button label="Очень длинный текст кнопки, который не помещается в максимальную ширину шестьсот пикселей и обрезается многоточием" />
      <div style={{ width: 320 }}>
        <Button size="m" variant="primary" label="Кнопка в узком контейнере — тоже многоточие" style={{ maxWidth: '100%' }} />
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as AllVariants,y as LongLabel,v as OnColor,h as Playground,g as WithIcons,b as __namedExportsOrder,m as default};