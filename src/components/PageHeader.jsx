import '../styles/pageheader.css';

const PageHeader = ({ tag, title, subtitle, action }) => {
  return (
    <div className="page-header">
      <div className="app-container page-header-content">
        <div className="page-title-group">
          {tag && <span className="page-tag">{tag}</span>}
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        {action && <div className="page-action">{action}</div>}
      </div>
    </div>
  );
};

export default PageHeader;
