const Badge = ({ type = 'amber', children }) => {
  const getBadgeClass = () => {
    switch (type) {
      case 'High Priority':
      case 'rose':
      case 'Rejected':
      case 'Overdue':
        return 'badge-rose';
      case 'Medium Priority':
      case 'blue':
      case 'Under Review':
      case 'Under Evaluation':
      case 'Active Billing':
        return 'badge-blue';
      case 'Normal':
      case 'emerald':
      case 'Resolved':
      case 'Approved':
      case 'Paid':
      case 'Closed':
        return 'badge-emerald';
      case 'Open':
      case 'amber':
      case 'Proposed':
      case 'Action Taken':
      default:
        return 'badge-amber';
    }
  };

  return (
    <span className={`badge ${getBadgeClass()}`}>
      {children}
    </span>
  );
};

export default Badge;
