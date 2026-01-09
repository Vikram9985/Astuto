import React, { useRef, useState, useEffect } from "react";
import "./Tabs.css";

export default function Tabs() {
  const [tabs, setTabs] = useState([
    { id: 1, title: "Tab 1" },
    { id: 2, title: "Tab 2" },
    { id: 3, title: "Tab 3" },
  ]);
  const [activeId, setActiveId] = useState(1);
  const [showMenu, setShowMenu] = useState(false);
  const [draggedTab, setDraggedTab] = useState(null);

  const containerRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      setIsOverflowing(el.scrollWidth > el.clientWidth);
    }
  }, [tabs]);

  const addTab = () => {
    const id = Date.now();
    setTabs([...tabs, { id, title: `New Tab` }]);
    setActiveId(id);
  };

  const deleteTab = (id) => {
    setTabs(tabs.filter((t) => t.id !== id));
    if (activeId === id && tabs.length > 1) {
      setActiveId(tabs[0].id);
    }
  };

  const onDragStart = (tab) => setDraggedTab(tab);

  const onDrop = (tab) => {
    if (!draggedTab || draggedTab.id === tab.id) return;
    const reordered = [...tabs];
    const from = reordered.indexOf(draggedTab);
    const to = reordered.indexOf(tab);
    reordered.splice(from, 1);
    reordered.splice(to, 0, draggedTab);
    setTabs(reordered);
  };

  return (
    <div className="tabs-wrapper">
      <div className="tabs-bar">
        <div className="tabs-container" ref={containerRef}>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`tab ${activeId === tab.id ? "active" : ""}`}
              draggable
              onDragStart={() => onDragStart(tab)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(tab)}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.title}
              <span className="close" onClick={(e) => {
                e.stopPropagation();
                deleteTab(tab.id);
              }}>
                ×
              </span>
            </div>
          ))}
        </div>

        {isOverflowing && (
          <div
            className="ellipsis"
            onMouseEnter={() => setShowMenu(true)}
            onMouseLeave={() => setShowMenu(false)}
          >
            ...
            {showMenu && (
              <div className="menu">
                {tabs.map((t) => (
                  <div
                    key={t.id}
                    className="menu-item"
                    onClick={() => setActiveId(t.id)}
                  >
                    {t.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <button className="add-btn" onClick={addTab}>+</button>
      </div>

      <div className="tab-content">
        Content of {tabs.find(t => t.id === activeId)?.title}
      </div>
    </div>
  );
}
