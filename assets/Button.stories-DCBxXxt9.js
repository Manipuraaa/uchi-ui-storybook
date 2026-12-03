import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-B1MG6t7B.js";import{n,r,t as i}from"./icons-Bm4a9KwZ.js";import"./Button.stories-_qpl2PEm.js";function a({size:e=`l`,variant:t=`brand`,state:r=`default`,label:i,iconLeft:a,iconRight:s,icon:c,className:l,onClick:u,type:d=`button`,...f}){let p=c!==void 0,m=r===`loading`,h=r===`disabled`,g=[`uchi-button`,`uchi-button--${e}`,`uchi-button--${t.replace(`_`,`-`)}`,p&&`uchi-button--icon-only`,m&&`uchi-button--loading`,l].filter(Boolean).join(` `);return(0,o.jsx)(`button`,{...f,type:d,className:g,disabled:h,"aria-disabled":m||void 0,"aria-busy":m||void 0,onClick:m?void 0:u,children:(0,o.jsxs)(`span`,{className:`uchi-button__surface`,children:[(0,o.jsx)(`span`,{className:`uchi-button__content`,children:p?(0,o.jsx)(`span`,{className:`uchi-button__icon`,children:c}):(0,o.jsxs)(o.Fragment,{children:[a&&(0,o.jsx)(`span`,{className:`uchi-button__icon`,children:a}),(0,o.jsx)(`span`,{className:`uchi-button__label`,children:i}),s&&(0,o.jsx)(`span`,{className:`uchi-button__icon`,children:s})]})}),m&&(0,o.jsx)(n,{className:`uchi-button__spinner`})]})})}var o;function s(){return(s=e((()=>{r(),o=t()})))()}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s(),r(),c=t(),l=[`l`,`m`,`s`],u=[`brand`,`primary`,`secondary`,`tertiary`,`on_color`],d=[`default`,`loading`,`disabled`],f={title:`Компоненты/Button`,id:`components-button`,component:a,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Кнопка. Один компонент для мобильного приложения и веба: высота и радиус маленькой кнопки меняются режимом платформы.\n\n**Size.** `l` — только поверх контента или в области, где кнопки прикреплены к низу экрана (мобильное приложение). `m`, `s` — в карточках, плашках и других блоках. У `s` область нажатия на 4 px шире кнопки с каждой стороны.\n\n**Variant.** `primary` — основное действие на экране. `brand` — кнопка в цвете продукта; обычно когда на экране уже есть `primary` и нужна ещё одна заметная кнопка. `secondary` — второстепенное действие рядом с `primary`. `tertiary` — без подложки. `on_color` — белая кнопка для цветной, фото или тёмной подложки; на светлый фон в светлой теме не кладём.\n\n**State.** `loading` — действие выполняется: спиннер вместо содержимого, ширина не меняется, нажать нельзя. `disabled` — недоступно; в мобильном приложении только когда кнопку нельзя скрыть.\n\nFigma: «🟢 Buttons» → набор `Button`. Спецификация и токены — `components/button/README.md` в репозитории."}}},argTypes:{size:{control:`inline-radio`,options:l,description:"Figma `Size`"},variant:{control:`inline-radio`,options:u,description:"Figma `Variant`"},state:{control:`inline-radio`,options:d,description:"Figma `State`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:{control:!1,description:"Figma `Show Icon Left` + `Icon Left`"},iconRight:{control:!1,description:"Figma `Show Icon Right` + `Icon Right`"},icon:{control:!1,description:"Figma `Icon Only = yes` + `Icon`. Нужен `aria-label`"}},args:{size:`l`,variant:`brand`,state:`default`,label:`Кнопка`}},p={name:`Песочница`,render:e=>(0,c.jsx)(`div`,{className:e.variant===`on_color`?`bs-on-color-bg`:void 0,children:(0,c.jsx)(a,{...e})})},m={name:`С иконками`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(`div`,{className:`bs-col`,children:l.map(e=>(0,c.jsxs)(`div`,{className:`bs-row`,children:[(0,c.jsx)(a,{size:e,label:`Кнопка`,iconLeft:(0,c.jsx)(i,{name:`Actions/plus`})}),(0,c.jsx)(a,{size:e,label:`Кнопка`,iconRight:(0,c.jsx)(i,{name:`Navigation/arrow_right`})}),(0,c.jsx)(a,{size:e,label:`Кнопка`,iconLeft:(0,c.jsx)(i,{name:`Actions/plus`}),iconRight:(0,c.jsx)(i,{name:`Navigation/arrow_right`})}),(0,c.jsx)(a,{size:e,icon:(0,c.jsx)(i,{name:`Actions/edit`}),"aria-label":`Изменить`})]},e))})},h={name:`Все варианты`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsxs)(`table`,{className:`bs-grid`,children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{}),l.map(e=>(0,c.jsx)(`th`,{colSpan:2,className:`text-caption-regular`,children:e},e))]})}),(0,c.jsx)(`tbody`,{children:u.map(e=>d.map(t=>(0,c.jsxs)(`tr`,{className:e===`on_color`?`bs-on-color-row`:void 0,children:[(0,c.jsxs)(`th`,{className:`text-caption-regular`,children:[e,(0,c.jsx)(`br`,{}),t]}),l.map(n=>[(0,c.jsx)(`td`,{children:(0,c.jsx)(a,{size:n,variant:e,state:t,label:`Кнопка`})},n+`l`),(0,c.jsx)(`td`,{children:(0,c.jsx)(a,{size:n,variant:e,state:t,icon:(0,c.jsx)(i,{name:`Other/circle`}),"aria-label":`Иконка`})},n+`i`)])]},e+t)))})]})},g={name:`on_color на подложке`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsxs)(`div`,{className:`bs-col`,children:[(0,c.jsx)(`div`,{className:`bs-row bs-on-color-bg`,children:d.map(e=>(0,c.jsx)(a,{variant:`on_color`,state:e,label:`Кнопка`},e))}),(0,c.jsx)(`div`,{className:`bs-row bs-on-color-bg bs-on-color-bg--dark`,children:d.map(e=>(0,c.jsx)(a,{variant:`on_color`,size:`m`,state:e,label:`Кнопка`},e))})]})},_={name:`Длинный текст`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsxs)(`div`,{className:`bs-col`,children:[(0,c.jsx)(a,{label:`Очень длинный текст кнопки, который не помещается в максимальную ширину шестьсот пикселей и обрезается многоточием`}),(0,c.jsx)(`div`,{style:{width:320},children:(0,c.jsx)(a,{size:`m`,variant:`primary`,label:`Кнопка в узком контейнере — тоже многоточие`,style:{maxWidth:`100%`}})})]})},v=[`Playground`,`WithIcons`,`AllVariants`,`OnColor`,`LongLabel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => (
    <div className={args.variant === 'on_color' ? 'bs-on-color-bg' : undefined}>
      <Button {...args} />
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Все свойства в панели снизу`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'С иконками',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="bs-col">
      {sizes.map((size) => (
        <div className="bs-row" key={size}>
          <Button size={size} label="Кнопка" iconLeft={<Icon name="Actions/plus" />} />
          <Button size={size} label="Кнопка" iconRight={<Icon name="Navigation/arrow_right" />} />
          <Button size={size} label="Кнопка" iconLeft={<Icon name="Actions/plus" />} iconRight={<Icon name="Navigation/arrow_right" />} />
          <Button size={size} icon={<Icon name="Actions/edit" />} aria-label="Изменить" />
        </div>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
                  <Button size={size} variant={variant} state={state} icon={<Icon name="Other/circle" />} aria-label="Иконка" />
                </td>,
              ])}
            </tr>
          )),
        )}
      </tbody>
    </table>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Как сетка набора в Figma: строки — вариант × состояние, столбцы — размер × «только иконка»`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as AllVariants,_ as LongLabel,g as OnColor,p as Playground,m as WithIcons,v as __namedExportsOrder,f as default};