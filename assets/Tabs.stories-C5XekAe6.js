import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,q as i}from"./iframe-BGTycP4-.js";function a({items:e,value:t,onChange:n,className:r,...i}){let a=(0,o.useRef)([]),c=(t,r)=>{let i=t.key===`ArrowRight`?1:t.key===`ArrowLeft`?-1:0;if(!i)return;t.preventDefault();let o=(r+i+e.length)%e.length;n?.(o),a.current[o]?.focus()};return(0,s.jsx)(`div`,{role:`radiogroup`,className:[`uchi-tabs`,r].filter(Boolean).join(` `),...i,children:e.map((e,r)=>{let i=r===t;return(0,s.jsx)(`button`,{ref:e=>{a.current[r]=e},type:`button`,role:`radio`,"aria-checked":i,tabIndex:i?0:-1,className:[`uchi-tabs__item`,i&&`uchi-tabs__item--selected`].filter(Boolean).join(` `),onClick:()=>!i&&n?.(r),onKeyDown:e=>c(e,r),children:(0,s.jsx)(`span`,{className:`uchi-tabs__label text-caption-bold`,children:e})},r)})})}var o,s;function c(){return(c=e((()=>{o=n(),s=t()})))()}var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),c(),l=t(),i(),{useArgs:u}=__STORYBOOK_MODULE_PREVIEW_API__,d={title:`Компоненты/Tabs`,id:`components-tabs`,component:a,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Сегментированный переключатель: 2–4 таба на дорожке, выбран всегда ровно один. iOS — `SegmentedControlView`.\n\nРастягивается на ширину контейнера, но не шире 600 (`content_max_width`). Табы делят ширину поровну.\n\n**Названия табов** — короткие, чтобы текст целиком умещался в таб на экране шириной 360 px. Если не влез — обрезается многоточием, но это аварийный случай, а не норма: лучше сократить название или уменьшить число табов.\n\nКлавиатура: стрелки влево / вправо меняют выбранный таб.\n\nFigma: «🟢 Tabs (segment controls)» → наборы `Tabs` и `.tab_item`. Спецификация и токены — `components/tabs/README.md` в репозитории."}}},argTypes:{items:{control:`object`,description:"Названия табов, 2–4 (Figma `Items` + `Label`)"},value:{control:{type:`number`,min:0,max:3},description:`Номер выбранного таба, с 0`},onChange:{control:!1}},args:{items:[`Предметы`,`ДЗ от учителя`],value:0}},f={name:`Песочница`,render:function(e){let[,t]=u();return(0,l.jsx)(`div`,{className:`tb-360`,children:(0,l.jsx)(a,{...e,onChange:e=>t({value:e})})})}},p=[[`Текст`,`Текст`],[`Текст`,`Текст`,`Текст`],[`Текст`,`Текст`,`Текст`,`Текст`]],m={name:`Все варианты`,render:()=>(0,l.jsx)(`div`,{className:`tb-col`,children:p.map(e=>(0,l.jsx)(`div`,{className:`tb-328`,children:(0,l.jsx)(a,{items:e,value:0})},e.length))})},h={name:`Как в продукте`,render:function(){let[{a:e=0,b:t=1},n]=u();return(0,l.jsxs)(`div`,{className:`tb-col tb-360`,children:[(0,l.jsx)(a,{items:[`Предметы`,`ДЗ от учителя`],value:e,onChange:e=>n({a:e})}),(0,l.jsx)(a,{items:[`Неделя`,`Месяц`,`Год`],value:t,onChange:e=>n({b:e})})]})}},g={name:`Длинное название`,render:()=>(0,l.jsx)(`div`,{className:`tb-360`,children:(0,l.jsx)(a,{items:[`Предметы`,`Домашние задания от учителя`,`Курсы`],value:1})})},_={name:`Максимальная ширина`,render:()=>(0,l.jsx)(a,{items:[`Неделя`,`Месяц`,`Год`],value:0})},v=[`Playground`,`AllItems`,`InProduct`,`LongLabel`,`MaxWidth`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <div className="tb-360">
        <Tabs {...args} onChange={(value) => updateArgs({ value })} />
      </div>
    );
  },
}`,...f.parameters?.docs?.source},description:{story:`Меняй табы в панели ниже или нажимай на них`,...f.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => (
    <div className="tb-col">
      {sets.map((items) => (
        <div key={items.length} className="tb-328">
          <Tabs items={items} value={0} />
        </div>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Сетка для сверки с Figma: ширина 328, как у мастера`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  render: function Render() {
    const [{ a = 0, b = 1 }, updateArgs] = useArgs<{ a?: number; b?: number }>();
    return (
      <div className="tb-col tb-360">
        <Tabs items={['Предметы', 'ДЗ от учителя']} value={a} onChange={(v) => updateArgs({ a: v })} />
        <Tabs items={['Неделя', 'Месяц', 'Год']} value={b} onChange={(v) => updateArgs({ b: v })} />
      </div>
    );
  },
}`,...h.parameters?.docs?.source},description:{story:`Как в продукте: «Детальная статистика» и период`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Длинное название',
  render: () => (
    <div className="tb-360">
      <Tabs items={['Предметы', 'Домашние задания от учителя', 'Курсы']} value={1} />
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`Длинное название — многоточие. Так делать не стоит: сократи название`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Максимальная ширина',
  render: () => <Tabs items={['Неделя', 'Месяц', 'Год']} value={0} />,
}`,..._.parameters?.docs?.source},description:{story:`В широком контейнере — не шире 600`,..._.parameters?.docs?.description}}}})))()}y();export{m as AllItems,h as InProduct,g as LongLabel,_ as MaxWidth,f as Playground,v as __namedExportsOrder,d as default};