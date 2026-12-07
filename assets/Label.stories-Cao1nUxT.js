import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-B9d5VIPp.js";import{r as n,t as r}from"./icons-B8Bjw1XU.js";import{n as i,t as a}from"./iconControl-bhoXmETL.js";function o({size:e=`m`,shape:t=`pill`,color:n=`black`,label:r,iconLeft:i,iconRight:a,className:o,...c}){return(0,s.jsxs)(`span`,{className:[`uchi-label`,`uchi-label--${e}`,`uchi-label--${t}`,`uchi-label--${n}`,o].filter(Boolean).join(` `),...c,children:[i&&(0,s.jsx)(`span`,{className:`uchi-label__icon`,"aria-hidden":!0,children:i}),(0,s.jsx)(`span`,{className:`uchi-label__text text-label-${e}`,children:r}),a&&(0,s.jsx)(`span`,{className:`uchi-label__icon`,"aria-hidden":!0,children:a})]})}var s;function c(){return(c=e((()=>{s=t()})))()}function l({platform:e}){return(0,u.jsxs)(`table`,{className:`lb-grid`,"data-platform":e,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{}),p.flatMap(e=>f.map(t=>(0,u.jsxs)(`th`,{children:[e,` · `,t]},e+t)))]})}),(0,u.jsx)(`tbody`,{children:d.map(e=>(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{children:e}),p.flatMap(t=>f.map(n=>(0,u.jsx)(`td`,{className:t===`white`?`lb-on-color`:void 0,children:(0,u.jsx)(o,{size:e,shape:n,color:t,label:`Текст`,iconLeft:(0,u.jsx)(r,{name:`ic_circle`}),iconRight:(0,u.jsx)(r,{name:`ic_circle`})})},t+n)))]},e))})]})}var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),c(),n(),u=t(),d=[`s`,`m`,`l`],f=[`pill`,`rounded`],p=[`black`,`white`],m={title:`Компоненты/Label`,id:`components-label`,component:o,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Лейбл — короткая неинтерактивная метка: статус, категория, «Новое». Не нажимается: для выбора и фильтров — `Chip`.\n\n**Size** `s` / `m` / `l`. Размеры, отступы и начертание зависят от режима платформы: в мобилке текст Bold, в десктопе — Regular, высота `l` 28 и 32. Переключи «Платформа» в панели сверху.\n\n**Shape** `pill` — полностью скруглённый, `rounded` — с небольшим скруглением. **Color** `black` — контрастный к фону экрана (в тёмной теме светлый), `white` — белый в обеих темах, для фото и цветных подложек.\n\nFigma: «🟢 Lables» → набор `Label`. Спецификация и токены — `components/label/README.md` в репозитории."}}},argTypes:{size:{control:`inline-radio`,options:d,description:"Figma `Size`"},shape:{control:`inline-radio`,options:f,description:"Figma `Shape`"},color:{control:`inline-radio`,options:p,description:"Figma `Color`"},label:{control:`text`,description:"Figma `Label`"},iconLeft:a("Figma `Show Icon Left` + `Icon Left`"),iconRight:a("Figma `Show Icon Right` + `Icon Right`")},args:{size:`m`,shape:`pill`,color:`black`,label:`Текст`}},h={name:`Песочница`,render:e=>e.color===`white`?(0,u.jsx)(`div`,{className:`lb-on-color-bg`,children:(0,u.jsx)(o,{...e})}):(0,u.jsx)(o,{...e})},g={name:`Все варианты`,render:()=>(0,u.jsxs)(`div`,{className:`lb-cols`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`h3`,{className:`text-h4-bold`,children:`Мобилка`}),(0,u.jsx)(l,{platform:`mobile-default`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`h3`,{className:`text-h4-bold`,children:`Десктоп`}),(0,u.jsx)(l,{platform:`desktop`})]})]})},_={name:`Текст и иконки`,render:()=>(0,u.jsx)(`table`,{className:`lb-grid`,children:(0,u.jsx)(`tbody`,{children:d.map(e=>(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{children:e}),(0,u.jsx)(`td`,{children:(0,u.jsx)(o,{size:e,label:`Новое`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(o,{size:e,label:`Новое`,iconLeft:(0,u.jsx)(r,{name:`ic_circle`})})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(o,{size:e,shape:`rounded`,label:`Новое`,iconRight:(0,u.jsx)(r,{name:`ic_circle`})})})]},e))})})},v=[`Playground`,`AllVariants`,`Content`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) =>
    args.color === 'white' ? (
      <div className="lb-on-color-bg"><Label {...args} /></div>
    ) : (
      <Label {...args} />
    ),
}`,...h.parameters?.docs?.source},description:{story:"Меняй свойства в панели ниже. `white` показан на цветной подложке",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="lb-cols">
      <div><h3 className="text-h4-bold">Мобилка</h3><Grid platform="mobile-default" /></div>
      <div><h3 className="text-h4-bold">Десктоп</h3><Grid platform="desktop" /></div>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: мобилка и десктоп рядом, независимо от переключателя платформы`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Текст и иконки',
  render: () => (
    <table className="lb-grid">
      <tbody>
        {sizes.map((size) => (
          <tr key={size}>
            <th>{size}</th>
            <td><Label size={size} label="Новое" /></td>
            <td><Label size={size} label="Новое" iconLeft={<Icon name="ic_circle" />} /></td>
            <td><Label size={size} shape="rounded" label="Новое" iconRight={<Icon name="ic_circle" />} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Без иконок и с одной иконкой`,..._.parameters?.docs?.description}}}})))()}y();export{g as AllVariants,_ as Content,h as Playground,v as __namedExportsOrder,m as default};