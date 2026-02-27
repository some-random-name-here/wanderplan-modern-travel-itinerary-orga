
        import React from "react";
import { Tabs, Tab } from "@heroui/react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
        export default function TabsNav() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const routeToKey = (pathname) => {
  if(pathname.endsWith('/timeline')) return 'timeline';
  if(pathname.endsWith('/map')) return 'map';
  if(pathname.endsWith('/details')) return 'details';
  if(pathname.endsWith('/documents')) return 'documents';
  if(pathname.endsWith('/collaborators')) return 'collaborators';
  return 'overview';
  };

  const selected = routeToKey(location.pathname);

  function handleChange(key){
  const base = `/trips/${id}`;
  switch(key){
  case 'overview':
  navigate(base);
  break;
  case 'timeline':
  navigate(`${base}/timeline`);
  break;
  case 'map':
  navigate(`${base}/map`);
  break;
  case 'details':
  navigate(`${base}/details`);
  break;
  case 'documents':
  navigate(`${base}/documents`);
  break;
  case 'collaborators':
  navigate(`${base}/collaborators`);
  break;
  default:
  navigate(base);
  }
  }
        return (
            <div className="w-full">
    <Tabs
    selectedKey={selected}
    onSelectionChange={handleChange}
    classNames={{
    tabList: "backdrop-blur-sm bg-[var(--color-surface)]/70 rounded-xl p-1 border border-[var(--color-border)]",
    cursor: "bg-[var(--color-primary)] rounded-lg",
    tab: "rounded-lg text-[var(--color-text)] min-w-24",
    tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
    }}
    >
    <Tab key="overview" title={<span className="text-[var(--color-text)]">Overview</span>} />
    <Tab key="timeline" title={<span className="text-[var(--color-text)]">Timeline</span>} />
    <Tab key="map" title={<span className="text-[var(--color-text)]">Map</span>} />
    <Tab key="details" title={<span className="text-[var(--color-text)]">Details</span>} />
    <Tab key="documents" title={<span className="text-[var(--color-text)]">Documents</span>} />
    <Tab key="collaborators" title={<span className="text-[var(--color-text)]">Collaborators</span>} />
    </Tabs>
    </div>
        );
        }
