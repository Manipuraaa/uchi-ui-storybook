import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-BpP4fdhY.js";import{i as n,n as r,r as i,t as a}from"./Chip-BnThgUmA.js";import{r as o,t as s}from"./icons-CDTQR4i3.js";import{n as c,t as l}from"./Button-CuGoQ0F3.js";import{n as u,t as d}from"./useSynced-DOzNPEHO.js";function f({value:e}){let[t,n]=u(e);return(0,p.jsxs)(`div`,{className:`bg-row`,children:[(0,p.jsx)(i,{value:t}),(0,p.jsx)(l,{size:`s`,variant:`secondary`,label:`+1`,onClick:()=>n(e=>(e??0)+1)}),(0,p.jsx)(l,{size:`s`,variant:`secondary`,label:`−1`,onClick:()=>n(e=>e&&e>1?e-1:void 0)}),(0,p.jsx)(l,{size:`s`,variant:`secondary`,label:`120`,onClick:()=>n(120)}),(0,p.jsx)(l,{size:`s`,variant:`secondary`,label:`Без числа`,onClick:()=>n(void 0)})]})}var p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),c(),o(),d(),p=t(),m={title:`Компоненты/Badge`,id:`components-badge`,component:i,tags:[`autodocs`],parameters:{layout:`padded`,actions:{disable:!0},interactions:{disable:!0},docs:{description:{component:"Бейдж — число или точка «есть новое». Уведомления, таб-бар, чип. Для награды и валюты — другой бейдж (`badge_award`, в коде пока нет).\n\n**Count** определяется по `value` сам: без числа — точка 12 × 12 (`dot`), 1–99 — число (`1-99`), больше 99 — «99+» (`99+`).\n\nFigma: «🟢 Badge» → набор `badge_info`. Спецификация и токены — `components/badge/README.md` в репозитории."}}},argTypes:{value:{control:{type:`number`,min:0},description:"Figma `Value`. Пусто — точка"}},args:{value:5}},h={name:`Песочница`,render:e=>(0,p.jsx)(f,{value:e.value})},g={name:`Все варианты`,parameters:{controls:{disable:!0}},render:()=>(0,p.jsxs)(`table`,{className:`bg-grid`,children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{children:`dot`}),(0,p.jsx)(`th`,{children:`1-99`}),(0,p.jsx)(`th`,{children:`99+`})]})}),(0,p.jsx)(`tbody`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{children:(0,p.jsx)(i,{})}),(0,p.jsx)(`td`,{children:(0,p.jsx)(i,{value:1})}),(0,p.jsx)(`td`,{children:(0,p.jsx)(i,{value:100})})]})})]})},_={name:`Как в продукте`,parameters:{controls:{disable:!0}},render:function(){let[e,t]=u(3);return(0,p.jsxs)(`div`,{className:`bg-row`,children:[(0,p.jsx)(a,{label:`Год`,state:`selected`,badge:e,onClick:()=>t(e=>e&&e>1?e-1:void 0)}),(0,p.jsxs)(`span`,{className:`bg-icon`,children:[(0,p.jsx)(s,{name:`ic_notification`}),(0,p.jsx)(i,{className:`bg-icon__badge`})]}),(0,p.jsx)(`span`,{className:`bg-hint text-caption-regular`,children:`Нажми на чип — число уменьшится`})]})}},v=[`Playground`,`AllCounts`,`InProduct`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  render: (args) => <LiveBadge value={args.value} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:`Как набор в Figma`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:`На чипе и на иконке`,..._.parameters?.docs?.description}}}})))()}y();export{g as AllCounts,_ as InProduct,h as Playground,v as __namedExportsOrder,m as default};