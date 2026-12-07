import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-BMIPGpiV.js";function n({variant:e=`neutral`,label:t,className:n,...i}){return(0,r.jsx)(`div`,{role:e===`error`?`alert`:`status`,className:[`uchi-snackbar`,`uchi-snackbar--${e}`,n].filter(Boolean).join(` `),...i,children:(0,r.jsx)(`div`,{className:`uchi-snackbar__text`,children:(0,r.jsx)(`span`,{className:`uchi-snackbar__label text-body-small-regular`,children:t})})})}var r;function i(){return(i=e((()=>{r=t()})))()}var a,o,s,c,l,u,d;function f(){return(f=e((()=>{i(),a=t(),o=[`neutral`,`error`],s={title:`Компоненты/Snackbar`,id:`components-snackbar`,component:n,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Короткое уведомление внизу экрана. iOS — `NotificationAlertView`.\n\n**Только текст**, максимум две строки: текст должен умещаться на экране шириной 360 px. Длиннее — обрезается многоточием. Кнопок в снекбаре пока нет.\n\n**Variant.** `neutral` — обычное уведомление, тёмная подложка одинаковая в обеих темах. `error` — что-то пошло не так.\n\nРастягивается на ширину контейнера, но не шире 600 (`content_max_width`). Когда показывать и где разместить — решает экран.\n\nFigma: «🟢 Snackbar» → набор `Snackbar`. Спецификация и токены — `components/snackbar/README.md` в репозитории."}}},argTypes:{variant:{control:`inline-radio`,options:o,description:"Figma `Variant`"},label:{control:`text`,description:"Figma `Label`"}},args:{variant:`neutral`,label:`Напоминание отправлено в чат класса`}},c={name:`Песочница`,render:e=>(0,a.jsx)(`div`,{className:`sb-wide`,children:(0,a.jsx)(n,{...e})})},l={name:`Все варианты`,render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,children:[o.map(e=>(0,a.jsx)(`div`,{className:`sb-336`,children:(0,a.jsx)(n,{variant:e,label:`Текст уведомления, максимум две строки`})},e)),o.map(e=>(0,a.jsx)(`div`,{className:`sb-336`,children:(0,a.jsx)(n,{variant:e,label:`Не удалось отправить задание. Проверь интернет и попробуй ещё раз`})},e+`-2`))]})},u={name:`Максимальная ширина`,render:()=>(0,a.jsx)(`div`,{className:`sb-col`,children:(0,a.jsx)(n,{label:`Растягивается на ширину контейнера, но не шире 600`})})},d=[`Playground`,`AllVariants`,`MaxWidth`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => (
    <div className="sb-wide">
      <Snackbar {...args} />
    </div>
  ),
}`,...c.parameters?.docs?.source},description:{story:`Поменяй текст и вариант в панели ниже`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="sb-col">
      {variants.map((v) => (
        <div key={v} className="sb-336">
          <Snackbar variant={v} label="Текст уведомления, максимум две строки" />
        </div>
      ))}
      {variants.map((v) => (
        <div key={v + '-2'} className="sb-336">
          <Snackbar variant={v} label="Не удалось отправить задание. Проверь интернет и попробуй ещё раз" />
        </div>
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: ширина 336, как в мастере`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Максимальная ширина',
  render: () => (
    <div className="sb-col">
      <Snackbar label="Растягивается на ширину контейнера, но не шире 600" />
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:`Растягивается на ширину контейнера, но не шире 600`,...u.parameters?.docs?.description}}}})))()}f();export{l as AllVariants,u as MaxWidth,c as Playground,d as __namedExportsOrder,s as default};