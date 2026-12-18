import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-DQd_8mSl.js";var n;function r(){return(r=e((()=>{n=new URL(`ic-placeholder-error-DVauTE6n.png`,import.meta.url).href})))()}function i({size:e=`2xs`,shape:t=`rounded`,state:r=`loading`,className:i,...o}){return(0,a.jsx)(`div`,{"aria-hidden":`true`,className:[`uchi-skeleton`,`uchi-skeleton--${e}`,`uchi-skeleton--${t}`,i].filter(Boolean).join(` `),...o,children:r===`error`&&(0,a.jsx)(`img`,{className:`uchi-skeleton__error-icon`,src:n,alt:``,"aria-hidden":`true`})})}var a;function o(){return(o=e((()=>{r(),a=t()})))()}var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),s=t(),c=[`2xs`,`xs`,`s`,`m`,`l`,`xl`,`2xl`],l=[`rounded`,`pill`],u={title:`Компоненты/Skeleton`,id:`components-skeleton`,component:i,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Заглушка на время загрузки контента: мерцающий градиентный блок на месте будущего изображения или текста.\n\n**Size** — размер по шкале `2xs`…`2xl`. **Shape** `rounded` — вытянутый прямоугольник (текст, картинка, строка), тянется по ширине контейнера, не шире 600; `pill` — квадрат (аватар, иконка).\n\n**State** `loading` — обычное мерцание, `error` — поверх показана иконка ошибки загрузки, когда содержимое не загрузилось.\n\nДекоративный элемент: сам по себе скрыт от скринридера (`aria-hidden`) — состояние загрузки объявляет обёртка контента (`aria-busy`), а не скелетон.\n\nFigma: «🟢 Skeletons + Placeholders». Спецификация — `components/skeleton/README.md`."}}},argTypes:{size:{control:`select`,options:c,description:"Figma `Size`"},shape:{control:`inline-radio`,options:l,description:"Figma `Shape`"},state:{control:`inline-radio`,options:[`loading`,`error`],description:"Figma `State`"}},args:{size:`m`,shape:`rounded`,state:`loading`}},d={name:`Песочница`},f={name:`Все варианты`,render:()=>(0,s.jsx)(`div`,{className:`sk-grid`,children:[`loading`,`error`].map(e=>(0,s.jsxs)(`div`,{className:`sk-state-block`,children:[(0,s.jsx)(`h4`,{className:`text-caption-bold`,children:`State=${e}`}),(0,s.jsx)(`div`,{className:`sk-rows`,children:c.map(t=>(0,s.jsxs)(`div`,{className:`sk-row`,children:[(0,s.jsx)(`span`,{className:`text-caption sk-row-label`,children:t}),l.map(n=>(0,s.jsx)(`div`,{className:`sk-cell`,style:n===`rounded`?{width:169}:void 0,children:(0,s.jsx)(i,{size:t,shape:n,state:e})},n))]},t))})]},e))})},p={name:`Как в продукте`,render:()=>(0,s.jsxs)(`div`,{className:`sk-card`,children:[(0,s.jsx)(i,{size:`2xl`,shape:`rounded`}),(0,s.jsxs)(`div`,{className:`sk-card-row`,children:[(0,s.jsx)(i,{size:`m`,shape:`pill`}),(0,s.jsxs)(`div`,{className:`sk-card-lines`,children:[(0,s.jsx)(i,{size:`xs`,shape:`rounded`,style:{width:160}}),(0,s.jsx)(i,{size:`2xs`,shape:`rounded`,style:{width:100}})]})]})]})},m=[`Playground`,`AllVariants`,`InProduct`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ name: 'Песочница' }`,...d.parameters?.docs?.source},description:{story:`Меняй Size / Shape / State в панели свойств`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="sk-grid">
      {(['loading', 'error'] as const).map((state) => (
        <div key={state} className="sk-state-block">
          <h4 className="text-caption-bold">{\`State=\${state}\`}</h4>
          <div className="sk-rows">
            {sizes.map((size) => (
              <div key={size} className="sk-row">
                <span className="text-caption sk-row-label">{size}</span>
                {shapes.map((shape) => (
                  <div key={shape} className="sk-cell" style={shape === 'rounded' ? { width: 169 } : undefined}>
                    <Skeleton size={size} shape={shape} state={state} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: все Size × Shape × State, светлая/тёмная тема — через свитчер темы сверху`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: () => (
    <div className="sk-card">
      <Skeleton size="2xl" shape="rounded" />
      <div className="sk-card-row">
        <Skeleton size="m" shape="pill" />
        <div className="sk-card-lines">
          <Skeleton size="xs" shape="rounded" style={{ width: 160 }} />
          <Skeleton size="2xs" shape="rounded" style={{ width: 100 }} />
        </div>
      </div>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Как в продукте: карточка урока загружается — картинка, заголовок и аватар учителя`,...p.parameters?.docs?.description}}}})))()}h();export{f as AllVariants,p as InProduct,d as Playground,m as __namedExportsOrder,u as default};