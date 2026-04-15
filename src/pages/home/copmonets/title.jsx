
function Title({children,titleZh,titleEn}) {
  return (
    <div className="title">
      {children}
      <span className="zh">{titleZh}</span>
      <span className="en">{titleEn}</span>
    </div>
  );
}
export default Title;
