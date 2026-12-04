import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-XRKqo-hP.js";import{i as n,n as r,r as i,t as a}from"./Chip-B612f1He.js";import{r as o,t as s}from"./icons-D69RdU-r.js";import{n as c,t as l}from"./useSynced-BotPbzcH.js";function u({value:e}){let[t,n]=c(e);return(0,d.jsxs)(`div`,{className:`bg-row`,children:[(0,d.jsx)(i,{value:t}),(0,d.jsx)(`button`,{type:`button`,className:`bg-btn text-caption-bold`,onClick:()=>n(e=>(e??0)+1),children:`+1`}),(0,d.jsx)(`button`,{type:`button`,className:`bg-btn text-caption-bold`,onClick:()=>n(e=>e&&e>1?e-1:void 0),children:`−1`}),(0,d.jsx)(`button`,{type:`button`,className:`bg-btn text-caption-bold`,onClick:()=>n(120),children:`120`}),(0,d.jsx)(`button`,{type:`button`,className:`bg-btn text-caption-bold`,onClick:()=>n(void 0),children:`Без числа`})]})}var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),o(),l(),d=t(),f={title:`Компоненты/Badge`,id:`components-badge`,component:i,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Бейдж — число или точка «есть новое». Уведомления, таб-бар, чип. Для награды и валюты — другой бейдж (`badge_award`, в коде пока нет).\n\n**Count** определяется по `value` сам: без числа — точка 12 × 12 (`dot`), 1–99 — число (`1-99`), больше 99 — «99+» (`99+`).\n\nFigma: «🟢 Badge» → набор `badge_info`. Спецификация и токены — `components/badge/README.md` в репозитории."}}},argTypes:{value:{control:{type:`number`,min:0},description:"Figma `Value`. Пусто — точка"}},args:{value:5}},p={name:`Песочница`,render:e=>(0,d.jsx)(u,{value:e.value})},m={name:`Все варианты`,parameters:{controls:{disable:!0}},render:()=>(0,d.jsxs)(`table`,{className:`bg-grid`,children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:`dot`}),(0,d.jsx)(`th`,{children:`1-99`}),(0,d.jsx)(`th`,{children:`99+`})]})}),(0,d.jsx)(`tbody`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(i,{})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(i,{value:1})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(i,{value:100})})]})})]})},h={name:`Как в продукте`,parameters:{controls:{disable:!0}},render:function(){let[e,t]=c(3);return(0,d.jsxs)(`div`,{className:`bg-row`,children:[(0,d.jsx)(a,{label:`Год`,state:`selected`,badge:e,onClick:()=>t(e=>e&&e>1?e-1:void 0)}),(0,d.jsxs)(`span`,{className:`bg-icon`,children:[(0,d.jsx)(s,{name:`ic_notification`}),(0,d.jsx)(i,{className:`bg-icon__badge`})]}),(0,d.jsx)(`span`,{className:`bg-hint text-caption-regular`,children:`Нажми на чип — число уменьшится`})]})}},g=[`Playground`,`AllCounts`,`InProduct`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => <LiveBadge value={args.value} />,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="bg-grid">
      <thead>
        <tr><th>dot</th><th>1-99</th><th>99+</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><Badge /></td>
          <td><Badge value={1} /></td>
          <td><Badge value={100} /></td>
        </tr>
      </tbody>
    </table>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Как набор в Figma`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Как в продукте',
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [n, setN] = useSynced<number | undefined>(3);
    return (
      <div className="bg-row">
        <Chip label="Год" state="selected" badge={n} onClick={() => setN((x) => (x && x > 1 ? x - 1 : undefined))} />
        <span className="bg-icon">
          <Icon name="ic_notification" />
          <Badge className="bg-icon__badge" />
        </span>
        <span className="bg-hint text-caption-regular">Нажми на чип — число уменьшится</span>
      </div>
    );
  },
}`,...h.parameters?.docs?.source},description:{story:`На чипе и на иконке`,...h.parameters?.docs?.description}}}})))()}_();export{m as AllCounts,h as InProduct,p as Playground,g as __namedExportsOrder,f as default};